import qrcode

# 1. Ange din webbadress
url = "https://hampuseriksson.github.io/wedding.html"

# 2. Konfigurera QR-koden
qr = qrcode.QRCode(
    version=1,  # Styr storleken på matrisen (1 är minst)
    error_correction=qrcode.constants.ERROR_CORRECT_M,  # Medelhög felkorrigering (klarar repor/smuts)
    box_size=10,  # Storlek på varje enskild kvadrat i pixlar
    border=4,  # Marginal runt koden (standard är 4)
)

qr.add_data(url)
qr.make(fit=True)

# 3. Skapa och spara bilden
# Färg rgb #a3b27b
img = qr.make_image(fill_color=(163, 178, 123), back_color="white")
img.save("min_permanenta_qr.png")

print("QR-koden har skapats och sparats som min_permanenta_qr.png!")
