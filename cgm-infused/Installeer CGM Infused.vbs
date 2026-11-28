' CGM Infused installeren - start de installatie zonder zichtbare console.
' De uitleg/installatie-wizard verschijnt vanzelf. (Werkt Windows Script Host
' niet, gebruik dan 'Installeer CGM Infused.cmd'.)
Option Explicit
Dim sh, fso, here, cmd
Set sh  = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
here = fso.GetParentFolderName(WScript.ScriptFullName)
cmd = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & here & "\install.ps1"""
sh.Run cmd, 0, False   ' 0 = verborgen venster, False = niet wachten
