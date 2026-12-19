KNP LIVE ONLINE REQUEST — VERSION 1

ชุดนี้ต่อยอดจากเว็บไซต์ KNP LIVE เดิม เพิ่มแบบฟอร์มส่งคำขอใช้บริการไปยัง Google Sheets ผ่าน Google Apps Script

เริ่มต้น:
1) อ่าน INSTALL_MANAGEMENT_SYSTEM_TH.txt
2) ตั้งค่า Script Properties: SPREADSHEET_ID (และ NOTIFY_EMAIL หากต้องการ)
3) Run setupKnpLiveSheet
4) Deploy Apps Script เป็น Web App (Execute as Me / Anyone)
5) ใส่ URL /exec ลงใน index.html แทน PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE
6) เผยแพร่ index.html และ assets/ ไปยัง GitHub Pages

หมายเหตุ: admin.html รุ่นทดลองเดิมถูกตัดออกจากแพ็กเกจนี้ เพราะการเก็บ Admin Key ในหน้าเว็บสาธารณะไม่ปลอดภัย และขอบเขตเวอร์ชันนี้เน้นรับคำขอเท่านั้น
