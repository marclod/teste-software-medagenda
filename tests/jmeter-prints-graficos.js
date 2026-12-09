const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require(path.join(__dirname, 'e2e', 'node_modules', '@playwright', 'test'));

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'docs', 'evidencias', 'jmeter');
const STRESS_PAGES = path.join(ROOT, 'jmeter', 'relatorios', 'stress', 'content', 'pages');
const CARGA_INDEX = path.join(ROOT, 'jmeter', 'relatorios', 'carga', 'index.html');

async function capturarPainel(page, bodyId, outFile) {
  const trigger = page.locator(`[href="#${bodyId}"]`).first();
  const body = page.locator(`#${bodyId}`);

  const isExpanded = await body.evaluate((el) => el.classList.contains('in'));
  if (!isExpanded) {
    await trigger.click();
    await page.waitForTimeout(800);
  }

  // Garante renderizacao do canvas Flot dentro do painel
  await body.locator('canvas').first().waitFor({ state: 'visible', timeout: 15000 });
  await page.waitForTimeout(600);

  const panel = body.locator('xpath=ancestor::div[contains(@class, "panel")][1]');
  await panel.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await panel.screenshot({ path: path.join(OUT_DIR, outFile) });
  console.log('Salvo:', outFile);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });

  try {
    // 1. OverTime: Active Threads, Response Times e Percentiles
    await page.goto(pathToFileURL(path.join(STRESS_PAGES, 'OverTime.html')).href, {
      waitUntil: 'networkidle',
    });
    await page.waitForTimeout(800);
    await capturarPainel(page, 'bodyActiveThreadsOverTime', 'stress-01-active-threads.png');
    await capturarPainel(page, 'bodyResponseTimeOverTime', 'stress-02-response-times.png');
    await capturarPainel(page, 'bodyResponseTimePercentilesOverTime', 'stress-03-percentiles.png');

    // 2. Throughput: Total TPS e Response Codes Per Second
    await page.goto(pathToFileURL(path.join(STRESS_PAGES, 'Throughput.html')).href, {
      waitUntil: 'networkidle',
    });
    await page.waitForTimeout(800);
    await capturarPainel(page, 'bodyTotalTPS', 'stress-04-transactions.png');
    await capturarPainel(page, 'bodyCodesPerSecond', 'stress-05-response-codes.png');

    // 3. Carga: tabela Statistics
    await page.goto(pathToFileURL(CARGA_INDEX).href, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const statsTable = page.locator('#statisticsTable');
    await statsTable.waitFor({ state: 'visible', timeout: 15000 });
    const statsPanel = statsTable.locator('xpath=ancestor::div[contains(@class, "panel")][1]');
    await statsPanel.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await statsPanel.screenshot({ path: path.join(OUT_DIR, 'carga-statistics.png') });
    console.log('Salvo: carga-statistics.png');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
