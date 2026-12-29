name=chrome-custom-newtab
rm -f $name.zip && zip -r $name.zip . -x "deploy.sh" "*.zip" ".git/*" ".DS_Store" "*.pem" "*.crx"
git add .
git commit -m . .
git push -v
