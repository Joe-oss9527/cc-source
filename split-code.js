#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const inputFile = process.argv[2] || 'cli-beautified.js';
const outputDir = process.argv[3] || 'cli-modules';

console.log(`正在分析文件: ${inputFile}`);
console.log(`输出目录: ${outputDir}`);

// 创建输出目录
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// 读取文件
const code = fs.readFileSync(inputFile, 'utf8');
const lines = code.split('\n');

console.log(`总行数: ${lines.length}`);

// 分析代码结构
function analyzeStructure(lines) {
    const modules = [];
    const functions = [];
    const exports = [];
    const imports = [];
    
    let currentModule = null;
    let currentFunction = null;
    let braceDepth = 0;
    let moduleStart = 0;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        
        // 统计花括号深度
        const openBraces = (line.match(/\{/g) || []).length;
        const closeBraces = (line.match(/\}/g) || []).length;
        braceDepth += openBraces - closeBraces;
        
        // 检测import语句
        if (trimmed.startsWith('import ') || trimmed.includes('require(')) {
            imports.push({
                line: i + 1,
                content: trimmed.substring(0, 100),
                type: trimmed.startsWith('import ') ? 'ES6' : 'CommonJS'
            });
        }
        
        // 检测export语句
        if (trimmed.startsWith('export ') || trimmed.includes('module.exports') || trimmed.includes('exports.')) {
            exports.push({
                line: i + 1,
                content: trimmed.substring(0, 100),
                type: trimmed.startsWith('export ') ? 'ES6' : 'CommonJS'
            });
        }
        
        // 检测函数定义
        const funcMatch = trimmed.match(/^(?:async\s+)?(?:function\s+)?([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?:\(|=)/);
        if (funcMatch) {
            const funcName = funcMatch[1];
            if (funcName && funcName.length > 1) {
                functions.push({
                    name: funcName,
                    line: i + 1,
                    startDepth: braceDepth
                });
                currentFunction = funcName;
            }
        }
        
        // 检测变量模块定义 (var xxx = E(...))
        const moduleMatch = trimmed.match(/^(?:var|let|const)\s+([a-zA-Z0-9_$]+)\s*=\s*E\(/);
        if (moduleMatch) {
            const moduleName = moduleMatch[1];
            modules.push({
                name: moduleName,
                startLine: i + 1,
                endLine: null,
                content: []
            });
            currentModule = modules[modules.length - 1];
            moduleStart = i;
        }
        
        // 收集模块内容
        if (currentModule && !currentModule.endLine) {
            currentModule.content.push(line);
            
            // 检测模块结束 (通常是 }); 或 }) 在深度0)
            if (braceDepth === 0 && (trimmed === '});' || trimmed === '})')) {
                currentModule.endLine = i + 1;
                currentModule = null;
            }
        }
    }
    
    return { modules, functions, exports, imports };
}

// 拆分成块
function splitIntoChunks(lines, chunkSize = 10000) {
    const chunks = [];
    let currentChunk = [];
    let braceDepth = 0;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        currentChunk.push(line);
        
        // 跟踪花括号深度
        const openBraces = (line.match(/\{/g) || []).length;
        const closeBraces = (line.match(/\}/g) || []).length;
        braceDepth += openBraces - closeBraces;
        
        // 在合适的位置分割（深度为0且达到块大小）
        if (currentChunk.length >= chunkSize && braceDepth === 0) {
            chunks.push({
                startLine: i - currentChunk.length + 2,
                endLine: i + 1,
                content: currentChunk.join('\n')
            });
            currentChunk = [];
        }
    }
    
    // 添加最后一块
    if (currentChunk.length > 0) {
        chunks.push({
            startLine: lines.length - currentChunk.length + 1,
            endLine: lines.length,
            content: currentChunk.join('\n')
        });
    }
    
    return chunks;
}

// 提取特定功能模块
function extractFeatures(lines) {
    const features = {
        console: [],
        error: [],
        fetch: [],
        dom: [],
        crypto: [],
        network: [],
        file: [],
        process: [],
        other: []
    };
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].toLowerCase();
        
        if (line.includes('console')) features.console.push(i + 1);
        else if (line.includes('error') || line.includes('exception')) features.error.push(i + 1);
        else if (line.includes('fetch') || line.includes('request')) features.fetch.push(i + 1);
        else if (line.includes('dom') || line.includes('document') || line.includes('window')) features.dom.push(i + 1);
        else if (line.includes('crypto') || line.includes('hash')) features.crypto.push(i + 1);
        else if (line.includes('http') || line.includes('socket')) features.network.push(i + 1);
        else if (line.includes('fs') || line.includes('file')) features.file.push(i + 1);
        else if (line.includes('process') || line.includes('spawn')) features.process.push(i + 1);
    }
    
    return features;
}

// 执行分析
console.log('\n开始分析代码结构...');
const structure = analyzeStructure(lines);

console.log(`\n找到 ${structure.modules.length} 个模块`);
console.log(`找到 ${structure.functions.length} 个函数`);
console.log(`找到 ${structure.imports.length} 个导入语句`);
console.log(`找到 ${structure.exports.length} 个导出语句`);

// 保存模块
if (structure.modules.length > 0) {
    console.log('\n提取模块...');
    structure.modules.forEach((module, index) => {
        if (module.content.length > 0) {
            const filename = `${outputDir}/module-${index}-${module.name}.js`;
            fs.writeFileSync(filename, module.content.join('\n'));
            console.log(`  - ${filename} (${module.content.length} 行)`);
        }
    });
}

// 按大小拆分
console.log('\n按大小拆分文件...');
const chunks = splitIntoChunks(lines, 10000);
chunks.forEach((chunk, index) => {
    const filename = `${outputDir}/chunk-${index.toString().padStart(3, '0')}.js`;
    fs.writeFileSync(filename, chunk.content);
    console.log(`  - ${filename} (行 ${chunk.startLine}-${chunk.endLine})`);
});

// 提取功能模块
console.log('\n分析功能分布...');
const features = extractFeatures(lines);
const featureStats = {};
for (const [feature, lineNumbers] of Object.entries(features)) {
    if (lineNumbers.length > 0) {
        featureStats[feature] = lineNumbers.length;
        console.log(`  - ${feature}: ${lineNumbers.length} 处引用`);
    }
}

// 生成分析报告
const report = {
    totalLines: lines.length,
    modules: structure.modules.map(m => ({
        name: m.name,
        startLine: m.startLine,
        endLine: m.endLine,
        size: m.content.length
    })),
    functions: structure.functions.slice(0, 100), // 只保存前100个
    imports: structure.imports,
    exports: structure.exports,
    chunks: chunks.map(c => ({
        file: `chunk-${chunks.indexOf(c).toString().padStart(3, '0')}.js`,
        startLine: c.startLine,
        endLine: c.endLine,
        size: c.content.length
    })),
    features: featureStats
};

fs.writeFileSync(`${outputDir}/analysis-report.json`, JSON.stringify(report, null, 2));
console.log(`\n分析报告已保存到 ${outputDir}/analysis-report.json`);

// 生成索引文件
const indexContent = `# 代码模块索引

## 文件信息
- 原始文件: ${inputFile}
- 总行数: ${lines.length}
- 模块数: ${structure.modules.length}
- 函数数: ${structure.functions.length}

## 模块列表
${structure.modules.map((m, i) => `${i + 1}. **${m.name}** (行 ${m.startLine}-${m.endLine})`).join('\n')}

## 功能分布
${Object.entries(featureStats).map(([k, v]) => `- ${k}: ${v} 处引用`).join('\n')}

## 文件块
${chunks.map((c, i) => `- chunk-${i.toString().padStart(3, '0')}.js (行 ${c.startLine}-${c.endLine})`).join('\n')}
`;

fs.writeFileSync(`${outputDir}/INDEX.md`, indexContent);
console.log(`索引文件已保存到 ${outputDir}/INDEX.md`);

console.log('\n拆分完成！');
console.log(`所有文件已保存到 ${outputDir}/ 目录`);