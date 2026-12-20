# BiFu Fix14 Astra inputs

Run from this directory on Linux or macOS. The nine parts reconstruct one ZIP.

```sh
cat BiFu-Fix14-Astra-Inputs.zip.part-a[a-i] > BiFu-Fix14-Astra-Inputs.zip
echo "84246d53ad2737f1a58522d9833b71ca12fe2be6abe25874bf75aec1f62ef685  BiFu-Fix14-Astra-Inputs.zip" | shasum -a 256 -c - &&
unzip -n BiFu-Fix14-Astra-Inputs.zip &&
unzip -n BiFu-Fix13-Revised-Editable-Checkpoint.zip -d checkpoint
```

The revised 63-second preview controls the story. The 4-second Gate 04B clip controls BB's surf movement. The checkpoint contains the editable project and an older 45-second source used for the opening, mount and end card.

Follow BIFU-FIX14-ASTRA-EXACT.txt at the repository root for Gate 14A.
