#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const command = process.argv[2] || 'help';
const target = process.argv[3];

const modulesDir = 'cli-modules';
const reportFile = `${modulesDir}/analysis-report.json`;

// 读取分析报告
function loadReport() {
    if (fs.existsSync(reportFile)) {
        return JSON.parse(fs.readFileSync(reportFile, 'utf8'));
    }
    console.error('请先运行 split-code.js 生成分析报告');
    process.exit(1);
}

// 搜索功能
function searchInModules(keyword) {
    console.log(`搜索关键词: "${keyword}"\n`);
    
    const results = [];
    const files = fs.readdirSync(modulesDir).filter(f => f.endsWith('.js'));
    
    for (const file of files) {
        const content = fs.readFileSync(path.join(modulesDir, file), 'utf8');
        const lines = content.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].toLowerCase().includes(keyword.toLowerCase())) {
                results.push({
                    file: file,
                    line: i + 1,
                    content: lines[i].trim().substring(0, 100)
                });
            }
        }
    }
    
    console.log(`找到 ${results.length} 个匹配项:\n`);
    results.slice(0, 50).forEach(r => {
        console.log(`${r.file}:${r.line} - ${r.content}`);
    });
    
    if (results.length > 50) {
        console.log(`\n... 还有 ${results.length - 50} 个结果未显示`);
    }
}

// 提取特定功能
function extractFeature(feature) {
    const features = {
        'api': ['fetch', 'request', 'axios', 'http', 'endpoint'],
        'auth': ['auth', 'token', 'login', 'session', 'jwt'],
        'error': ['error', 'exception', 'catch', 'throw', 'stack'],
        'crypto': ['crypto', 'hash', 'encrypt', 'decrypt', 'cipher'],
        'file': ['fs', 'file', 'read', 'write', 'path'],
        'process': ['spawn', 'exec', 'fork', 'process', 'child'],
        'ui': ['render', 'component', 'view', 'display', 'dom'],
        'data': ['parse', 'stringify', 'json', 'serialize', 'buffer'],
        'event': ['emit', 'on', 'once', 'listener', 'event'],
        'stream': ['stream', 'pipe', 'readable', 'writable', 'transform']
    };
    
    const keywords = features[feature] || [feature];
    console.log(`提取功能: ${feature}`);
    console.log(`搜索关键词: ${keywords.join(', ')}\n`);
    
    const outputDir = `${modulesDir}-${feature}`;
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }
    
    const files = fs.readdirSync(modulesDir).filter(f => f.endsWith('.js'));
    let extractedCount = 0;
    
    for (const file of files) {
        const content = fs.readFileSync(path.join(modulesDir, file), 'utf8');
        const contentLower = content.toLowerCase();
        
        if (keywords.some(k => contentLower.includes(k))) {
            fs.copyFileSync(
                path.join(modulesDir, file),
                path.join(outputDir, file)
            );
            extractedCount++;
        }
    }
    
    console.log(`提取了 ${extractedCount} 个相关模块到 ${outputDir}/`);
}

// 分析依赖关系
function analyzeDependencies(moduleName) {
    const moduleFile = `${modulesDir}/module-*-${moduleName}.js`;
    const files = fs.readdirSync(modulesDir).filter(f => 
        f.includes(moduleName) && f.endsWith('.js')
    );
    
    if (files.length === 0) {
        console.log(`未找到模块: ${moduleName}`);
        return;
    }
    
    console.log(`分析模块: ${files[0]}\n`);
    const content = fs.readFileSync(path.join(modulesDir, files[0]), 'utf8');
    
    // 查找引用
    const imports = [];
    const requires = [];
    const references = [];
    
    // ES6 imports
    const importMatches = content.matchAll(/import\s+.*?from\s+['"](.+?)['"]/g);
    for (const match of importMatches) {
        imports.push(match[1]);
    }
    
    // CommonJS requires
    const requireMatches = content.matchAll(/require\(['"](.+?)['"]\)/g);
    for (const match of requireMatches) {
        requires.push(match[1]);
    }
    
    // 变量引用
    const varMatches = content.matchAll(/([A-Z][a-zA-Z0-9_]+)/g);
    const varSet = new Set();
    for (const match of varMatches) {
        if (match[1].length > 2) {
            varSet.add(match[1]);
        }
    }
    references.push(...Array.from(varSet));
    
    console.log('依赖分析结果:');
    console.log('================');
    
    if (imports.length > 0) {
        console.log('\nES6 Imports:');
        imports.forEach(i => console.log(`  - ${i}`));
    }
    
    if (requires.length > 0) {
        console.log('\nCommonJS Requires:');
        requires.forEach(r => console.log(`  - ${r}`));
    }
    
    if (references.length > 0) {
        console.log(`\n可能的模块引用 (前20个):`);
        references.slice(0, 20).forEach(r => console.log(`  - ${r}`));
    }
}

// 生成调用图
function generateCallGraph() {
    console.log('生成函数调用关系图...\n');
    
    const report = loadReport();
    const callGraph = {};
    
    // 简化的调用图（只分析前100个函数）
    const functions = report.functions.slice(0, 100);
    
    for (const func of functions) {
        callGraph[func.name] = {
            line: func.line,
            calls: [],
            calledBy: []
        };
    }
    
    // 保存调用图
    fs.writeFileSync(`${modulesDir}/call-graph.json`, JSON.stringify(callGraph, null, 2));
    
    console.log(`调用图已保存到 ${modulesDir}/call-graph.json`);
    console.log(`分析了 ${functions.length} 个函数`);
}

// 统计信息
function showStats() {
    const report = loadReport();
    
    console.log('代码统计信息');
    console.log('============\n');
    
    console.log(`总行数: ${report.totalLines.toLocaleString()}`);
    console.log(`模块数: ${report.modules.length}`);
    console.log(`函数数: ${report.functions.length}`);
    console.log(`导入数: ${report.imports.length}`);
    console.log(`导出数: ${report.exports.length}`);
    console.log(`文件块: ${report.chunks.length}`);
    
    console.log('\n功能分布:');
    for (const [feature, count] of Object.entries(report.features)) {
        console.log(`  ${feature}: ${count} 处引用`);
    }
    
    console.log('\n最大的模块 (前10个):');
    const sortedModules = report.modules
        .sort((a, b) => b.size - a.size)
        .slice(0, 10);
    
    sortedModules.forEach(m => {
        console.log(`  ${m.name}: ${m.size} 行`);
    });
}

// 帮助信息
function showHelp() {
    console.log(`
高级代码分析工具
================

用法: node analyze-advanced.js <命令> [参数]

命令:
  search <keyword>      - 在所有模块中搜索关键词
  extract <feature>     - 提取特定功能的模块
                         支持: api, auth, error, crypto, file, 
                               process, ui, data, event, stream
  deps <module>        - 分析模块的依赖关系
  graph                - 生成函数调用图
  stats                - 显示统计信息
  help                 - 显示此帮助信息

示例:
  node analyze-advanced.js search console
  node analyze-advanced.js extract auth
  node analyze-advanced.js deps pH
  node analyze-advanced.js stats
`);
}

// 主程序
switch (command) {
    case 'search':
        if (!target) {
            console.error('请提供搜索关键词');
            process.exit(1);
        }
        searchInModules(target);
        break;
        
    case 'extract':
        if (!target) {
            console.error('请提供要提取的功能');
            process.exit(1);
        }
        extractFeature(target);
        break;
        
    case 'deps':
        if (!target) {
            console.error('请提供模块名');
            process.exit(1);
        }
        analyzeDependencies(target);
        break;
        
    case 'graph':
        generateCallGraph();
        break;
        
    case 'stats':
        showStats();
        break;
        
    case 'help':
    default:
        showHelp();
        break;
}