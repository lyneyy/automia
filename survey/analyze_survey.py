"""Jalankan seluruh analisis survei Data Gathering Automia sekaligus.

Cara pakai, dari folder proyek:
  python survey/analyze_survey.py survey/jawaban.xlsx

Urutan:
  1. survey/label_kalimat.py      label manual jenis tugas untuk contoh instruksi responden
  2. survey/uji_model_responden.mjs  uji model AI pada contoh instruksi tersebut
  3. survey/analisis_survei.py    statistik, koding tema, dan grafik untuk laporan
"""
import subprocess, sys
src = sys.argv[1] if len(sys.argv) > 1 else 'survey/jawaban.xlsx'
for cmd in ([sys.executable, 'survey/label_kalimat.py', src], ['node', 'survey/uji_model_responden.mjs'],
            [sys.executable, 'survey/analisis_survei.py', src]):
    print('>', ' '.join(cmd)); subprocess.run(cmd, check=True)
