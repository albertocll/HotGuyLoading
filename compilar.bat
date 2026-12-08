@echo off
setlocal
cd /d "%~dp0"
echo ==== Hot Guy Loading: compilando APK ====
if "%JAVA_HOME%"=="" if exist "%ProgramFiles%\Android\Android Studio\jbr\bin\java.exe" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
if "%ANDROID_HOME%"=="" set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
echo [1/4] npm install
call npm install --no-audit --no-fund || goto :error
echo [2/4] expo prebuild
if not exist android (
  call npx expo prebuild --platform android --no-install || goto :error
  powershell -NoProfile -Command "(Get-Content android\gradle.properties) -replace 'Xmx2048m','Xmx4096m' -replace 'enableMinifyInReleaseBuilds=true','enableMinifyInReleaseBuilds=false' | Set-Content android\gradle.properties"
)
echo [3/4] gradle assembleRelease (solo arm64, unos minutos)
pushd android
call gradlew.bat assembleRelease -PreactNativeArchitectures=arm64-v8a || (popd & goto :error)
popd
echo [4/4] copiando APK
copy /Y "android\app\build\outputs\apk\release\app-release.apk" "HotGuyLoading.apk" || goto :error
echo ==== LISTO: HotGuyLoading.apk ====
echo OK> build-status.txt
goto :eof
:error
echo ==== ERROR, revisa build-log.txt ====
echo ERROR> build-status.txt
exit /b 1
