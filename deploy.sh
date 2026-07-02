echo "Building app..."
npm run build
echo "Deploy files to server..."
scp -r dist/* root@203.145.47.211:/var/www/html/
echo "Done!"