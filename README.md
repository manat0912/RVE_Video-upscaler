# REAL-Video-Enhancer

A pinokio script for git clone https://github.com/TNTwise/REAL-Video-Enhancer.git

The installer requires Python 3.11 or newer and creates its environment with Python 3.11. Existing environments created with Python 3.10 must be reset and reinstalled before launching.

NVIDIA installs use PyTorch 2.7.0, TorchVision 0.22.0, and TorchAudio 2.7.0 with CUDA 12.8. The [official PyTorch wheel index](https://download.pytorch.org/whl/cu128/) provides Python 3.11 builds for Windows x64 and Linux x86_64. The optional SageAttention and FlashAttention installers are omitted because the available wheels for this Torch/CUDA stack target Python 3.10.

