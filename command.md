Start HelloPhone in the background
```bash
EMU=/home/aliak/HarmonyOS/command-line-tools/emulator/Emulator
"$EMU" -start HelloPhone >/tmp/emulator-hellophone.log 2>&1 &
sleep 5
cat /tmp/emulator-hellophone.log
```

Wait for boot completion and verify hdc connection
```bash
export PATH="/home/aliak/HarmonyOS/command-line-tools/sdk/default/openharmony/toolchains:$PATH"
hdc list targets
```

Build and install HSKBangla onto the reopened emulator
```bash
export PATH="/home/aliak/HarmonyOS/command-line-tools/sdk/default/openharmony/toolchains:/home/aliak/HarmonyOS/command-line-tools/hvigor/bin:$PATH"
cd /media/aliak/Projects/final_7th/Mobile_Plateform/HSKBangla
hvigorw assembleHap --no-daemon
hdc install -r entry/build/default/outputs/default/entry-default-unsigned.hap
hdc shell aa start -a EntryAbility -b com.example.hskbangla
```
