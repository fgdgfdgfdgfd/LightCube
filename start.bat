@ECHO OFF
color 5
title @dontcube
java -Xms500M -Xmx1G -Dfile.encoding=UTF-8 -jar server.jar
pause