import json
import time

def lambda_handler(event, context):
    for record in event['Records']:
        print(json.dumps(record, ensure_ascii=False))
    # 3秒待機
    time.sleep(3)
