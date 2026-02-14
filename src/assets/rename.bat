@echo off
setlocal enabledelayedexpansion

:: Initialize the counter
set /a count=1

:: Loop through all .jpg files in the current directory
for %%f in (*.jpg) do (
    :: Rename the file to name[number].jpg
    ren "%%f" "name!count!.jpg"
    
    :: Increment the counter
    set /a count+=1
)

echo Done! Renamed files up to name%count%.
pause