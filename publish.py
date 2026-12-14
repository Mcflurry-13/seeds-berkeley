"""Build a standalone static website from the checked-in prototype."""
import subprocess,sys,shutil
from pathlib import Path
root=Path(__file__).resolve().parent
project=root/'project'
subprocess.run([sys.executable,str(project/'build.py')],check=True)
site=root/'dist'
site.mkdir(exist_ok=True)
shutil.copyfile(project/'mobile.html',site/'index.html')
shutil.copyfile(project/'index.html',site/'review.html')
shutil.copyfile(project/'presentation.html',site/'presentation.html')
shutil.copytree(project/'assets',site/'assets',dirs_exist_ok=True)
for doc in ['MAP_SOURCES.md','SEASON_SOURCES.md']:
    shutil.copyfile(project/doc,site/doc)
(site/'vercel.json').write_text('{"cleanUrls":true}\n')
