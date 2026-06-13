const fs = require('fs');
const path = require('path');

const controllersDir = path.join(__dirname, 'backend', 'controllers');
const files = fs.readdirSync(controllersDir).filter(f => f.endsWith('.js'));

for (let file of files) {
    const filePath = path.join(controllersDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Change req.user.role !== 'superadmin' to req.user.role !== 'MasterAdmin'
    content = content.replace(/req\.user\.role !== ['"]superadmin['"]/gi, "req.user.role !== 'MasterAdmin'");
    content = content.replace(/req\.user\.role === ['"]superadmin['"]/gi, "req.user.role === 'MasterAdmin'");
    
    fs.writeFileSync(filePath, content);
}

console.log("Controllers updated to use MasterAdmin instead of superadmin for global access.");
