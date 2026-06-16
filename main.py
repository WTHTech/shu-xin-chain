from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
import sqlite3

app = FastAPI()

class SensorData(BaseModel):
    device_id: str
    batch_id: str
    air_temperature: float
    air_humidity: float
    soil_moisture: float
    soil_temperature: Optional[float] = 0.0
    light_intensity: Optional[float] = 0.0

# ---- 接口 1：给硬件用的【上传接口】 ----
@app.post("/upload")
async def receive_hardware_data(data: SensorData):
    try:
        conn = sqlite3.connect('shuxinlian.db')
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO sensor_data 
            (device_id, batch_id, air_temperature, air_humidity, soil_moisture, soil_temperature, light_intensity)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (data.device_id, data.batch_id, data.air_temperature, data.air_humidity, data.soil_moisture, data.soil_temperature, data.light_intensity))
        conn.commit()
        conn.close()
        return {"status": "success", "message": "数据已成功存入数据库"}
    except Exception as e:
        return {"status": "error", "message": str(e)}

# ---- 接口 2：给前端同学用的【查询接口】 ----
# 当网页请求 http://127.0.0.1:8000/data/BATCH_001 时，就会触发这个
@app.get("/data/{batch_id}")
async def get_latest_data(batch_id: str):
    try:
        conn = sqlite3.connect('shuxinlian.db')
        cursor = conn.cursor()
        
        # 1. 去数据表里，搜这个批次(batch_id)最新的一条传感器数据（按ID倒序排，只取第一条）
        cursor.execute("""
            SELECT air_temperature, air_humidity, soil_moisture, soil_temperature, light_intensity, created_at 
            FROM sensor_data 
            WHERE batch_id = ? 
            ORDER BY id DESC LIMIT 1
        """, (batch_id,))
        sensor_info = cursor.fetchone()
        conn.close()
        
        # 2. 如果这批次还没数据，给前端一个友好的提示
        if not sensor_info:
            return {
                "batch_id": batch_id,
                "crop_name": "阳江红薯（测试批次）", # 先写死一个默认值方便前端调试
                "location": "校内试验田",
                "description": "这是默认的测试批次描述，等待队长联系企业提供真实素材。",
                "latest_data": None
            }
        
        # 3. 如果有数据，组装成我们和前端约定好的、漂亮的 JSON 格式打包扔出去
        return {
            "batch_id": batch_id,
            "crop_name": "阳江红薯（测试批次）",
            "location": "校内试验田",
            "description": "这是默认的测试批次描述，等待队长联系企业提供真实素材。",
            "latest_data": {
                "air_temperature": sensor_info[0],
                "air_humidity": sensor_info[1],
                "soil_moisture": sensor_info[2],
                "soil_temperature": sensor_info[3],
                "light_intensity": sensor_info[4],
                "update_time": sensor_info[5]
            }
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/")
async def root():
    return {"message": "薯信链后端中转站正在正常运行！"}