module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/TNTwise/REAL-Video-Enhancer.git app",
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        venv_python: "3.11",
        path: "app",
        message: [
          "python -c \"import sys; assert sys.version_info >= (3, 11), 'RVE requires Python 3.11 or newer; reset and reinstall the environment'\"",
          "uv pip install -r requirements.txt",
          "uv pip install -r backend/requirements.txt",
          "pyside6-uic -g python testRVEInterface.ui > mainwindow.py",
          "pyside6-rcc -g python resources.qrc > resources_rc.py"
        ]
      }
    },
    {
      method: "fs.write",
      params: {
        path: "app/models/placeholder.txt",
        content: "This folder contains downloaded models."
      }
    },
    {
      method: "fs.download",
      params: {
        uri: "https://github.com/TNTwise/real-video-enhancer-models/releases/download/models/rife-v4.26.tar.gz",
        path: "app/models/rife-v4.26.tar.gz"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app/models",
        message: [
          "tar -xzvf rife-v4.26.tar.gz"
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app",
        }
      }
    }
  ]
}
