# Делает из dist-single/index.html фрагмент для предпросмотра на claude.ai (без внешнего скрипта Telegram).
import re
s = open('dist-single/index.html', encoding='utf-8').read()
js = re.search(r'<script type="module"[^>]*>(.*?)</script>', s, re.S).group(1)
css = ''.join(re.findall(r'<style[^>]*>(.*?)</style>', s, re.S))
open('preview.html', 'w', encoding='utf-8').write(
    '<title>Сборка</title>\n<meta name="claude:search" content="Прототип Telegram Mini App школы вайбкодинга на русском: марафон из 7 уроков, каталог промптов и Skills, профиль с прогрессом.">\n'
    f'<style>{css}\n:root{{--top:0px}}</style>\n<div id="root"></div>\n<script type="module">{js}</script>\n')
