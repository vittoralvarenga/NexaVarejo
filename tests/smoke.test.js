const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
const appScript = scripts.at(-1)?.[1] ?? '';

test('a página principal do NexaVarejo existe e identifica o produto', () => {
  assert.match(html, /<title>NexaVarejo/i);
  assert.match(html, /Gestão simplificada/i);
});

test('o JavaScript principal está presente e possui sintaxe válida', () => {
  assert.ok(appScript.length > 0, 'script principal não encontrado');
  assert.doesNotThrow(() => new vm.Script(appScript));
});

test('as funcionalidades centrais estão declaradas', () => {
  for (const name of ['renderDashboard', 'renderProducts', 'renderSales', 'renderStock',
    'openProduct', 'openSale', 'addSaleLine', 'updateSaleTotal', 'save']) {
    assert.match(appScript, new RegExp('function\\s+' + name + '\\s*\\('), name);
  }
});

test('o sistema persiste dados e trata falha na leitura do armazenamento', () => {
  assert.match(appScript, /localStorage\\.getItem\\(KEY\\)/);
  assert.match(appScript, /localStorage\\.setItem\\(KEY/);
  assert.match(appScript, /catch\\s*\\(e\\)/);
});

test('há proteção de saída para textos exibidos na interface', () => {
  assert.match(appScript, /function safe\\(s\\)/);
  assert.match(appScript, /&amp;/);
  assert.match(appScript, /&lt;/);
});

test('o fluxo de venda valida quantidade inteira e estoque disponível', () => {
  assert.match(appScript, /Number\\.isInteger\\(q\\)/);
  assert.match(appScript, /p\\.quantity\\s*<\\s*i\\.quantity/);
  assert.match(appScript, /quantity\\s*-=\\s*i\\.quantity/);
});

test('o cadastro valida nome, preço e quantidade', () => {
  assert.match(appScript, /!p\\.name\\s*\\|\\|\\s*p\\.price\\s*<=\\s*0\\s*\\|\\|\\s*p\\.quantity\\s*<\\s*0/);
});
