; Seadrawing — Instalador Windows x64 (NSIS)
; Instalação por usuário em %LOCALAPPDATA%\Programs\Seadrawing (sem UAC, compatível com auto-atualização)

!include "MUI2.nsh"
!include "FileFunc.nsh"

!ifndef APP_VERSION
  !define APP_VERSION "0.4.3.9.6"
!endif
!ifndef EXE_SOURCE
  !define EXE_SOURCE "build/seadrawing-windows-x64-portable.exe"
!endif
!ifndef ICON_SOURCE
  !define ICON_SOURCE "build/seadrawing.ico"
!endif
!ifndef OUT_FILE
  !define OUT_FILE "build/seadrawing-windows-x64-setup.exe"
!endif

!define APP_NAME "Seadrawing"
!define APP_PUBLISHER "Samwns"
!define APP_URL "https://samwns.github.io/Seadrawing/"
!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}"

Name "${APP_NAME} ${APP_VERSION}"
OutFile "${OUT_FILE}"
Unicode True
InstallDir "$LOCALAPPDATA\Programs\${APP_NAME}"
InstallDirRegKey HKCU "${UNINST_KEY}" "InstallLocation"
RequestExecutionLevel user
SetCompressor /SOLID lzma
ShowInstDetails show
ShowUninstDetails show

!define MUI_ABORTWARNING
!define MUI_ICON "${ICON_SOURCE}"
!define MUI_UNICON "${ICON_SOURCE}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Seadrawing.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Seadrawing"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "PortugueseBR"
!insertmacro MUI_LANGUAGE "English"

Section "Seadrawing (obrigatório)" SecMain
  SectionIn RO
  SetOutPath "$INSTDIR"

  File "/oname=Seadrawing.exe" "${EXE_SOURCE}"
  File "/oname=Seadrawing.ico" "${ICON_SOURCE}"

  WriteUninstaller "$INSTDIR\Uninstall.exe"

  ; Atalho no Menu Iniciar
  CreateDirectory "$SMPROGRAMS\${APP_NAME}"
  CreateShortcut "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk" "$INSTDIR\Seadrawing.exe" "" "$INSTDIR\Seadrawing.ico" 0
  CreateShortcut "$SMPROGRAMS\${APP_NAME}\Desinstalar ${APP_NAME}.lnk" "$INSTDIR\Uninstall.exe" "" "$INSTDIR\Seadrawing.ico" 0

  ; Associação de arquivos .sdraw (HKCU, sem precisar de privilégios de administrador)
  WriteRegStr HKCU "Software\Classes\.sdraw" "" "Seadrawing.Project"
  WriteRegStr HKCU "Software\Classes\Seadrawing.Project" "" "Projeto Seadrawing"
  WriteRegStr HKCU "Software\Classes\Seadrawing.Project\DefaultIcon" "" "$INSTDIR\Seadrawing.ico,0"
  WriteRegStr HKCU "Software\Classes\Seadrawing.Project\shell\open\command" "" '"$INSTDIR\Seadrawing.exe" "%1"'

  ; Registro em "Aplicativos Instalados" do Windows
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayVersion" "${APP_VERSION}"
  WriteRegStr HKCU "${UNINST_KEY}" "Publisher" "${APP_PUBLISHER}"
  WriteRegStr HKCU "${UNINST_KEY}" "URLInfoAbout" "${APP_URL}"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayIcon" "$INSTDIR\Seadrawing.ico"
  WriteRegStr HKCU "${UNINST_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINST_KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNINST_KEY}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoRepair" 1

  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKCU "${UNINST_KEY}" "EstimatedSize" "$0"
SectionEnd

Section "Atalho na Área de Trabalho" SecDesktop
  CreateShortcut "$DESKTOP\${APP_NAME}.lnk" "$INSTDIR\Seadrawing.exe" "" "$INSTDIR\Seadrawing.ico" 0
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\Desinstalar ${APP_NAME}.lnk"
  RMDir "$SMPROGRAMS\${APP_NAME}"

  Delete "$INSTDIR\Seadrawing.exe"
  Delete "$INSTDIR\Seadrawing.ico"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"

  DeleteRegKey HKCU "${UNINST_KEY}"
  DeleteRegKey HKCU "Software\Classes\.sdraw"
  DeleteRegKey HKCU "Software\Classes\Seadrawing.Project"
SectionEnd
