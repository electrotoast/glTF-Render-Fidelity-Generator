import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ConfigReader} from '../../../lib/config-reader.js';
import {DEVICE_PIXEL_RATIO} from '../../../lib/common.js';

const here = dirname(fileURLToPath(import.meta.url));
const test = resolve(here, '../..');
const names = ['3ds-max-nitrous', '3ds-max-arnold-accelerated'];
const [name, renderer] = process.argv.slice(2);
const scenario = new ConfigReader(JSON.parse(readFileSync(join(test, 'config.json'), 'utf8')))
    .scenarioConfig(name);
if (!scenario || (renderer && !names.includes(renderer))) {
  throw new Error('Usage: npm run render-goldens:max -- <exact scenario name> [3ds-max-nitrous|3ds-max-arnold-accelerated]');
}
const modes = (renderer ? [renderer] : names).filter(mode => !scenario.exclude?.includes(mode));
if (!modes.length) throw new Error('The scenario excludes the selected renderer.');
const options = {
  scenario, modes, pixelRatio: DEVICE_PIXEL_RATIO,
  model: resolve(here, scenario.model), lighting: resolve(here, scenario.lighting),
  output: join(test, 'goldens', name),
};
const child = spawnSync(process.env.PYTHON || 'python', [join(here, 'render.py'), JSON.stringify(options)],
    {stdio: 'inherit'});
if (child.error) throw child.error;
process.exitCode = child.status ?? 1;
