<script setup lang="ts">
 
</script>

<template>
<div>
<div class="container">
        <header>
            <h1>display: inline-block 与 display: table-cell 的对比</h1>
            <p class="description">了解这两种CSS显示属性的区别、用法和最佳实践场景。</p>
        </header>
        
        <div class="comparison">
            <div class="section">
                <h2>display: inline-block</h2>
                <p>元素被显示为内联级别块容器。元素本身是内联的，但内部作为块容器。</p>
                
                <div class="code">
                    .element {<br>
                    &nbsp;&nbsp;display: inline-block;<br>
                    &nbsp;&nbsp;width: 100px;<br>
                    &nbsp;&nbsp;height: 100px;<br>
                    }
                </div>
                
                <h3>特点：</h3>
                <ul>
                    <li>元素在同一行显示</li>
                    <li>可以设置宽度和高度</li>
                    <li>垂直对齐方式通过vertical-align属性控制</li>
                    <li>元素之间有默认空白间隙（源自HTML中的空格或换行）</li>
                </ul>
                
                <div class="example">
                    <h3>示例：</h3>
                    <div class="inline-block-container">
                        <div class="inline-block-item">1</div>
                        <div class="inline-block-item">2</div>
                        <div class="inline-block-item">3</div>
                    </div>
                </div>
            </div>
            
            <div class="section">
                <h2>display: table-cell</h2>
                <p>元素作为表格单元格显示，类似于 &lt;td&gt; 元素。</p>
                
                <div class="code">
                    .container {<br>
                    &nbsp;&nbsp;display: table;<br>
                    &nbsp;&nbsp;width: 100%;<br>
                    }<br>
                    .element {<br>
                    &nbsp;&nbsp;display: table-cell;<br>
                    &nbsp;&nbsp;vertical-align: middle;<br>
                    }
                </div>
                
                <h3>特点：</h3>
                <ul>
                    <li>元素表现为表格单元格</li>
                    <li>默认宽度根据内容自适应</li>
                    <li>可以轻松实现垂直居中</li>
                    <li>需要父元素设置为display: table</li>
                    <li>相邻元素会自动等高</li>
                </ul>
                
                <div class="example">
                    <h3>示例：</h3>
                    <div class="table-container">
                        <div class="table-row">
                            <div class="table-cell">单元格 1</div>
                            <div class="table-cell">单元格 2</div>
                            <div class="table-cell">单元格 3</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="summary">
            <h2>对比总结</h2>
            
            <table>
                <tr>
                    <th>特性</th>
                    <th>inline-block</th>
                    <th>table-cell</th>
                </tr>
                <tr>
                    <td>布局方式</td>
                    <td>内联块级元素</td>
                    <td>表格单元格</td>
                </tr>
                <tr>
                    <td>宽度设置</td>
                    <td>可以明确设置</td>
                    <td>根据内容自适应，也可设置</td>
                </tr>
                <tr>
                    <td>垂直对齐</td>
                    <td>使用vertical-align属性</td>
                    <td>使用vertical-align属性（更可靠）</td>
                </tr>
                <tr>
                    <td>元素间隙</td>
                    <td>有默认空白间隙</td>
                    <td>无间隙</td>
                </tr>
                <tr>
                    <td>等高效果</td>
                    <td>需要额外处理</td>
                    <td>默认自动等高</td>
                </tr>
                <tr>
                    <td>使用场景</td>
                    <td>水平排列元素、导航菜单</td>
                    <td>表格布局、垂直居中、多列等高</td>
                </tr>
            </table>
            
            <h3>常见使用场景：</h3>
            <div class="use-cases">
                <div class="use-case">
                    <h3>inline-block 适用场景</h3>
                    <ul>
                        <li>水平导航菜单</li>
                        <li>图标和文字并列显示</li>
                        <li>网格布局（需处理间隙）</li>
                        <li>需要内联但设置宽高的元素</li>
                    </ul>
                </div>
                
                <div class="use-case">
                    <h3>table-cell 适用场景</h3>
                    <ul>
                        <li>垂直居中内容</li>
                        <li>创建等高列布局</li>
                        <li>模拟表格布局</li>
                        <li>多列均匀分布</li>
                    </ul>
                </div>
            </div>
        </div>
        
        <footer>
            <p>© 2023 CSS显示属性对比 | 仅供学习参考</p>
        </footer>
    </div>
</div>
</template>
<style scoped>
* {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            padding: 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        header {
            text-align: center;
            margin-bottom: 40px;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        h1 {
            color: #2c3e50;
            margin-bottom: 10px;
        }
        
        .description {
            color: #7f8c8d;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .comparison {
            display: flex;
            gap: 30px;
            margin-bottom: 40px;
            flex-wrap: wrap;
        }
        
        .section {
            flex: 1;
            min-width: 300px;
            background: white;
            border-radius: 10px;
            padding: 25px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        .section h2 {
            color: #2c3e50;
            padding-bottom: 10px;
            margin-bottom: 20px;
            border-bottom: 2px solid #3498db;
        }
        
        .example {
            margin: 25px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid #3498db;
        }
        
        .inline-block-container {
            background: #e8f4fc;
            padding: 10px;
            margin: 15px 0;
            border-radius: 5px;
        }
        
        .inline-block-item {
            display: inline-block;
            width: 80px;
            height: 80px;
            background: #3498db;
            color: white;
            text-align: center;
            line-height: 80px;
            margin: 5px;
            border-radius: 5px;
        }
        
        .table-container {
            display: table;
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
        }
        
        .table-row {
            display: table-row;
        }
        
        .table-cell {
            display: table-cell;
            padding: 15px;
            background: #3498db;
            color: white;
            text-align: center;
            border: 2px solid #2c3e50;
            vertical-align: middle;
        }
        
        .summary {
            background: white;
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            margin-bottom: 40px;
        }
        
        .summary h2 {
            color: #2c3e50;
            text-align: center;
            margin-bottom: 25px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        
        th, td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        
        th {
            background-color: #3498db;
            color: white;
        }
        
        tr:nth-child(even) {
            background-color: #f2f2f2;
        }
        
        .use-cases {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }
        
        .use-case {
            flex: 1;
            min-width: 250px;
            background: #e8f4fc;
            padding: 20px;
            border-radius: 8px;
        }
        
        .use-case h3 {
            color: #2c3e50;
            margin-bottom: 15px;
        }
        
        footer {
            text-align: center;
            margin-top: 40px;
            color: #7f8c8d;
            font-size: 0.9em;
        }
        
        @media (max-width: 768px) {
            .comparison {
                flex-direction: column;
            }
        }
        
        .code {
            font-family: 'Courier New', monospace;
            background: #2c3e50;
            color: #ecf0f1;
            padding: 15px;
            border-radius: 5px;
            margin: 15px 0;
            overflow-x: auto;
        }
</style>