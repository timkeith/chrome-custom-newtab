name=chrome-custom-newtab
rm -f $name.zip && zip -r $name.zip manifest.json background.js popup.html popup.js icons/
git add .
git commit -m . .
git push -v
