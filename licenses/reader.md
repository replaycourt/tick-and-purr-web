# Licences of everything the reader loads

| File | What | Origin | Licence | Changed here |
|---|---|---|---|---|
| `files/cut-….bin` | U2-Netp, cuts the animal out | github.com/xuebinqin/U-2-Net, ONNX from huggingface.co/BritishWerewolf/U-2-Netp | Apache-2.0 | side outputs removed, shape calculations stored as constants, weights rounded to whole numbers with a scale per input and output, biases corrected to match |
| `files/face-1-….bin` to `-2-….bin` | RTMPose-m, AP-10K, 256 x 256: eyes, nose, joints | github.com/open-mmlab/mmpose, `rtmpose-m_simcc-ap10k_pt-aic-coco_210e-256x256-7a041aa1_20230206` | Apache-2.0 | shape calculations stored as constants, weights rounded to whole numbers with a scale per input and output (small layers: 16-bit floats), biases corrected to match |
| `files/coat-1-….bin` to `-2-….bin` | DINOv2-small, 8-bit: image features | github.com/facebookresearch/dinov2, ONNX from huggingface.co/Xenova/dinov2-small | Apache-2.0 | position table stored for 16 x 16 patches, weights rounded again, more coarsely, with a scale per input and output, biases corrected to match; the weights of three layers are unpacked to 32-bit floats |
| `files/runtime-….bin` | ONNX Runtime Web 1.31.1, WebAssembly | github.com/microsoft/onnxruntime | MIT | none (packed with LZMA) |
| in `worker-….js` | LZMA and rANS decoders | own work, from the public descriptions of the formats | own | |
| in `worker-….js` | JavaScript part of ONNX Runtime Web 1.31.1 | as above | MIT | bundled |
| in `worker-….js` | `coat-weights.json`, `eye-weights.json`, `light-weights.json`, `cat-finder.json`, `head-shape.json` and all rules | own work | own | |

The dots stand for a checksum of the content. The files are packed, the worker unpacks them.
Apache-2.0 asks for a copy of the licence, the copyright notices and a note about changes (last column) when the files are passed on; MIT asks for the copyright notice.
Copyright: U-2-Net, Xuebin Qin and co-authors; MMPose, Open-MMLab 2018-2020; DINOv2, Meta Platforms, Inc. and affiliates; ONNX Runtime, Microsoft Corporation.

## Data behind the weights (nothing of it is shipped)

- RTMPose: AP-10K (CC BY 4.0); pre-trained on COCO and AI Challenger, whose photos have their own terms.
- Own classifiers: Oxford-IIIT Pet (CC BY-SA 4.0) and Open Images V7 (photos CC BY 2.0, boxes CC BY 4.0).
