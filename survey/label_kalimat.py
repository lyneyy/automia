# Label manual jenis tugas untuk contoh instruksi responden (pertanyaan 17, 18, 19).
# Label ditentukan dari isi kalimat, bukan dari nomor pertanyaan.
# X  = bukan instruksi atau terlalu singkat untuk dinilai ("-", "Tidak ada", "red")
# A  = ambigu, maksudnya tidak bisa dipastikan
# L  = di luar cakupan Automia (membaca email/file, menyusun rencana atau tabel, mempelajari jadwal)
# E  = email, C = calendar, H = html_invitation, T = edit_template (revisi), M = multiple_actions
# Jalankan: python survey/label_kalimat.py <file jawaban.xlsx>
import json, sys
import pandas as pd

# Label bawaan per pertanyaan, lalu pengecualian per nomor baris (0 = responden pertama).
DEFAULT = {17: 'E', 18: 'C', 19: 'H'}
EXCEPT = {
    17: {6: 'X', 12: 'X', 23: 'L', 26: 'X', 28: 'L', 29: 'A', 30: 'X', 31: 'A', 42: 'L'},
    18: {12: 'X', 26: 'X', 27: 'L', 29: 'L', 30: 'X', 31: 'L', 33: 'E', 35: 'L', 37: 'M', 42: 'L', 48: 'X'},
    19: {**{i: 'T' for i in (0, 1, 2, 3, 4, 8, 9, 13, 17, 18, 22, 25, 31, 32, 33, 36, 37, 40, 45, 47, 49)},
         **{i: 'X' for i in (6, 12, 21, 26, 29, 30, 39, 42, 43, 48)}, 14: 'A', 46: 'A'},
}
MAP = {'E': 'email', 'C': 'calendar', 'H': 'html_invitation', 'T': 'edit_template', 'M': 'multiple_actions',
       'X': 'bukan_instruksi', 'A': 'ambigu', 'L': 'luar_cakupan'}

def main(path):
    df = pd.read_excel(path) if path.endswith('xlsx') else pd.read_csv(path)
    cols = [c for c in df.columns if c.split('.')[0] in ('17', '18', '19')]
    out = []
    for col in cols:
        q = int(col.split('.')[0])
        for i, text in enumerate(df[col]):
            code = 'X' if pd.isna(text) else EXCEPT[q].get(i, DEFAULT[q])
            out.append({'q': q, 'i': i, 'text': '' if pd.isna(text) else str(text).strip().strip('"').strip(), 'label': MAP[code]})
    json.dump(out, open('survey/hasil/kalimat_responden.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(pd.Series([o['label'] for o in out]).value_counts().to_string())

if __name__ == '__main__':
    main(sys.argv[1])
