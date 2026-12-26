# App-Symbol: Ausschnitt um die Rübe aus dem Titelbild. Sichtbar bleibt je nach Handy etwa die Mitte (zwei Drittel).
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB').crop((140,555,920,1335))
im.resize((432,432),Image.LANCZOS).save(sys.argv[2])
