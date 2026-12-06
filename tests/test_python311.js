const assert = require('node:assert/strict')
const install = require('../install')
const torch = require('../torch')

const environment = install.run.find(step => step.params?.venv === 'env')
assert.equal(environment.params.venv_python, '3.11')
assert.match(environment.params.message[0], /sys\.version_info >= \(3, 11\)/)

const nvidiaInstallers = torch.run.filter(step => step.when?.includes("gpu === 'nvidia'"))
assert.equal(nvidiaInstallers.length, 2)
for (const installer of nvidiaInstallers) {
  const message = installer.params.message.join(' ')
  assert.match(message, /torch==2\.7\.0 torchvision==0\.22\.0 torchaudio==2\.7\.0/)
  assert.match(message, /whl\/cu128/)
  assert.doesNotMatch(message, /cp310/)
}

console.log('Python 3.11 NVIDIA installer checks passed')
