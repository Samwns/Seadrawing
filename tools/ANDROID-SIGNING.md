# Assinatura do Seadrawing para Android

O pacote oficial é `com.samwns.seadrawing`. A partir da republicação da v0.4.2, o SHA-256 do certificado é
`29:92:2E:B0:35:C1:65:91:46:C5:A3:EF:EC:1A:2F:13:BE:42:B8:C4:BF:45:22:5D:61:EA:20:85:FE:AB:84:75`.

## Compilar localmente

Para compilar com a chave oficial, execute `./tools/build-android.sh`. Acrescente `install` para instalar pelo ADB. O arquivo final é `build/android/seadrawing-android-arm64.apk`. Para desenvolvimento, use `./tools/build-android.sh debug`. Essa opção inclui as notificações, mas usa outra assinatura. O comando OFS sozinho gera apenas a base nativa do aplicativo.

A chave PKCS#12 de alias `seadrawing` fica em `~/.local/share/seadrawing-signing/release.p12` e a senha em `~/.config/seadrawing-signing/store.pass`. Restrinja os diretórios ao proprietário (700) e os arquivos a 600. Guarde cópias em locais privados separados e mantenha uma cópia fora do computador. Para restaurar, recoloque os dois arquivos nos mesmos caminhos e valide com `apksigner verify --print-certs` no APK gerado.

## Publicar pelo GitHub

O fluxo Auto Release usa os segredos do repositório `SEADRAWING_ANDROID_KEYSTORE_B64` (PKCS#12 em Base64) e `SEADRAWING_ANDROID_STORE_PASSWORD`. Somente a etapa de assinatura recebe esses valores. Uma execução manual com `verify_only` marcado testa a compilação sem publicar. As tags novas `v*` publicam automaticamente após a validação. Nunca publique os arquivos intermediários nem reexecute o fluxo antigo da tag v0.4.2, que usava uma chave temporária.

Antes de lançar, confira o identificador do pacote, incremente a versão e verifique se o certificado corresponde ao acima. A soma SHA-256 do arquivo APK muda a cada build. O identificador do certificado deve permanecer igual.
