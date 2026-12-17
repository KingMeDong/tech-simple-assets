# Builds the QR code drawn on the new phone in Reel 034 (a real, scannable code with harmless text)
# and prints it as a JS constant for scene.js (between the QR-DATA markers).
import json
import qrcode

TEXT = "STEP 1: PAIR UP"
q = qrcode.QRCode(version=1, error_correction=qrcode.constants.ERROR_CORRECT_M, border=0)
q.add_data(TEXT)
q.make(fit=False)
m = ["".join("1" if c else "0" for c in row) for row in q.get_matrix()]
print("const QR = " + json.dumps({"text": TEXT, "n": len(m), "m": m}) + ";")
