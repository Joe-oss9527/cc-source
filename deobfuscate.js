#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 读取混淆的代码
const inputFile = process.argv[2] || 'node_modules/@anthropic-ai/claude-code/cli.js';
const outputFile = process.argv[3] || 'cli-deobfuscated-custom.js';

console.log(`正在处理文件: ${inputFile}`);

let code = fs.readFileSync(inputFile, 'utf8');

// 保存原始的shebang
let shebang = '';
if (code.startsWith('#!')) {
    const firstNewline = code.indexOf('\n');
    shebang = code.slice(0, firstNewline + 1);
    code = code.slice(firstNewline + 1);
}

// 跳过版权和注释
const startMarker = 'import{createRequire';
const startIndex = code.indexOf(startMarker);
if (startIndex !== -1) {
    const header = code.slice(0, startIndex);
    code = code.slice(startIndex);
    
    // 保存头部信息
    fs.writeFileSync('cli-header.txt', shebang + header);
}

// 基本的美化处理
function beautifyCode(code) {
    let result = code;
    
    // 1. 在分号后添加换行
    result = result.replace(/;(?!\s*[\r\n])/g, ';\n');
    
    // 2. 在花括号前后添加换行
    result = result.replace(/\{(?!\s*[\r\n])/g, '{\n');
    result = result.replace(/\}(?!\s*[\r\n])/g, '\n}\n');
    
    // 3. 在逗号后添加空格（但不是换行）
    result = result.replace(/,(?!\s)/g, ', ');
    
    // 4. 在操作符周围添加空格
    result = result.replace(/([=!<>]+)(?!\s)/g, '$1 ');
    result = result.replace(/(?<!\s)([=!<>]+)/g, ' $1');
    
    // 5. 处理箭头函数
    result = result.replace(/=>(?!\s)/g, '=> ');
    result = result.replace(/(?<!\s)=>/g, ' =>');
    
    // 6. 清理多余的空行
    result = result.replace(/\n{3,}/g, '\n\n');
    
    return result;
}

// 提取和重命名变量
function extractVariableNames(code) {
    // 查找所有变量声明
    const varPattern = /(?:var|let|const)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;
    const funcPattern = /function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;
    
    const variables = new Set();
    let match;
    
    while ((match = varPattern.exec(code)) !== null) {
        variables.add(match[1]);
    }
    
    while ((match = funcPattern.exec(code)) !== null) {
        variables.add(match[1]);
    }
    
    return Array.from(variables);
}

// 美化代码
let beautifiedCode = beautifyCode(code);

// 提取变量信息
const variables = extractVariableNames(beautifiedCode);
console.log(`找到 ${variables.length} 个变量/函数名`);

// 保存变量映射表
const varMap = {};
variables.forEach((v, i) => {
    if (v.length <= 3 && /^[a-zA-Z0-9_]+$/.test(v)) {
        varMap[v] = `var_${i}`;
    }
});

fs.writeFileSync('variable-map.json', JSON.stringify(varMap, null, 2));

// 添加适当的缩进
function addIndentation(code) {
    const lines = code.split('\n');
    let indentLevel = 0;
    const indentedLines = [];
    
    for (let line of lines) {
        const trimmed = line.trim();
        
        // 减少缩进
        if (trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')')) {
            indentLevel = Math.max(0, indentLevel - 1);
        }
        
        // 添加缩进
        if (trimmed) {
            indentedLines.push('  '.repeat(indentLevel) + trimmed);
        } else {
            indentedLines.push('');
        }
        
        // 增加缩进
        if (trimmed.endsWith('{') || trimmed.endsWith('[') || trimmed.endsWith('(')) {
            indentLevel++;
        }
    }
    
    return indentedLines.join('\n');
}

beautifiedCode = addIndentation(beautifiedCode);

// 写入结果
const output = shebang + beautifiedCode;
fs.writeFileSync(outputFile, output);

console.log(`处理完成！输出文件: ${outputFile}`);
console.log(`文件大小: ${(output.length / 1024 / 1024).toFixed(2)} MB`);

// 生成统计信息
const stats = {
    originalSize: fs.statSync(inputFile).size,
    processedSize: output.length,
    variableCount: variables.length,
    lineCount: output.split('\n').length
};

fs.writeFileSync('deobfuscation-stats.json', JSON.stringify(stats, null, 2));
console.log('统计信息已保存到 deobfuscation-stats.json');