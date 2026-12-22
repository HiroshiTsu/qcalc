# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,012、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22373 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30138 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29180 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23746 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22117 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5050 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27043 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25167 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15940 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33571 | 202 | settings | 0520-settings.js |
| openPlot | 13109 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21203 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24385 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31847 | 191 | tools | 0480-tools-1.js |
| openWhole | 8663 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18526 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20197 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19288 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16163 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20995 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30875 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28781 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10932 | 150 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25474 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31605 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16728 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15685 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15440 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13786 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20669 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11091 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27273 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10396 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25647 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7817 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25775 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29054 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11969 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35640 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5027 | 3 | 2 | commit, commitWork |
| stopping | 5027 | 3 | 2 | commit, commitWork |
| skinTip | 35705 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5027 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11431 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11969 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34387 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3070 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2052 | 6 | 1 | foldKeys |
| dualKeys | 2008 | 5 | 1 | applyDualKeys |
| histTouching | 1535 | 4 | 1 | histTouchEnd |
| rpnKeys | 1961 | 4 | 1 | buildKeypad |
| digitsSeen | 26488 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33900 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1520 | 2 | 1 | showPreview |
| progEl | 2180 | 2 | 1 | progBand |
| previewTimer | 3070 | 2 | 1 | exprChanged |
| busyTimer | 5027 | 2 | 1 | commitWork |
| flashTimer | 5321 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 21 | — | 0050-number-format.js |
| groupedRun | 918 | 11 | — | 0050-number-format.js |
| formatProblem | 930 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 972 | 8 | — | 0060-pro.js |
| proOffered | 980 | 1 | — | 0060-pro.js |
| hasPro | 981 | 1 | — | 0060-pro.js |
| proGate | 1052 | 6 | — | 0060-pro.js |
| maxPrecision | 1058 | 1 | — | 0060-pro.js |
| try3dLeft | 1068 | 4 | — | 0060-pro.js |
| can3d | 1072 | 1 | — | 0060-pro.js |
| may3d | 1074 | 1 | — | 0060-pro.js |
| open3dOk | 1076 | 6 | — | 0060-pro.js |
| startTry3d | 1082 | 6 | — | 0060-pro.js |
| endTry3d | 1089 | 7 | — | 0060-pro.js |
| showTry3d | 1096 | 1 | — | 0060-pro.js |
| trycadLeft | 1101 | 1 | — | 0060-pro.js |
| trycadMark | 1105 | 1 | — | 0060-pro.js |
| trycadWasOn | 1106 | 1 | — | 0060-pro.js |
| cadOk | 1107 | 12 | — | 0060-pro.js |
| endTrycad | 1119 | 6 | — | 0060-pro.js |
| left3d | 1127 | 6 | — | 0060-pro.js |
| reviewApi | 1157 | 4 | — | 0060-pro.js |
| reviewRec | 1161 | 1 | — | 0060-pro.js |
| installTime | 1169 | 6 | — | 0060-pro.js |
| reviewWhy | 1176 | 22 | — | 0060-pro.js |
| reviewMoment | 1199 | 6 | — | 0060-pro.js |
| askReview | 1205 | 6 | — | 0060-pro.js |
| reviewNote | 1211 | 1 | — | 0060-pro.js |
| noteUse | 1217 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1222 | 9 | — | 0060-pro.js |
| reviewDone | 1232 | 7 | — | 0060-pro.js |
| decimalsOnly | 1246 | 1 | — | 0060-pro.js |
| optsFor | 1247 | 4 | — | 0060-pro.js |
| addNotes | 1254 | 4 | — | 0060-pro.js |
| exactBeside | 1261 | 4 | — | 0060-pro.js |
| plainerForms | 1265 | 16 | — | 0060-pro.js |
| engineOpts | 1281 | 7 | — | 0060-pro.js |
| timeLimit | 1291 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1309 | 14 | — | 0070-history.js |
| histLineCheck | 1349 | 16 | — | 0070-history.js |
| validAnsNo | 1365 | 1 | — | 0070-history.js |
| histNoOf | 1383 | 1 | — | 0070-history.js |
| numberLines | 1386 | 6 | histNo | 0070-history.js |
| ansSkip | 1400 | 1 | — | 0070-history.js |
| setAnsNos | 1409 | 4 | ansNos | 0070-history.js |
| ansOf | 1415 | 13 | — | 0070-history.js |
| ansFollowHistory | 1430 | 12 | — | 0070-history.js |
| ansNowIndex | 1443 | 6 | — | 0070-history.js |
| toAsk | 1464 | 1 | — | 0070-history.js |
| askUses | 1465 | 16 | — | 0070-history.js |
| saveHistoryNow | 1482 | 1 | — | 0070-history.js |
| trimHistory | 1485 | 6 | — | 0070-history.js |
| clip | 1497 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1546 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1552 | 1 | — | 0080-elements-1.js |
| histUser | 1553 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1554 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1580 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1595 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1606 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1628 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1634 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1653 | 1 | — | 0080-elements-1.js |
| pinchApply | 1656 | 9 | — | 0080-elements-1.js |
| freezeLong | 1669 | 9 | — | 0080-elements-1.js |
| thawLong | 1678 | 1 | — | 0080-elements-1.js |
| bindPinch | 1679 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1789 | 1 | — | 0080-elements-1.js |
| makeKey | 1828 | 44 | — | 0080-elements-1.js |
| bindPress | 1875 | 26 | — | 0080-elements-1.js |
| openVarPop | 1904 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1918 | 1 | — | 0080-elements-1.js |
| symPage | 1922 | 22 | — | 0080-elements-1.js |
| symFields | 1945 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1962 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2010 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2033 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2034 | 12 | — | 0080-elements-1.js |
| foldKeys | 2053 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2069 | 35 | — | 0080-elements-1.js |
| setPage | 2104 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2117 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2130 | 9 | — | 0080-elements-1.js |
| progOn | 2150 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2151 | 4 | — | 0080-elements-1.js |
| progType | 2156 | 7 | — | 0080-elements-1.js |
| progInt | 2164 | 5 | — | 0080-elements-1.js |
| progParts | 2169 | 11 | — | 0080-elements-1.js |
| progBand | 2181 | 10 | progEl | 0080-elements-1.js |
| progSave | 2191 | 1 | — | 0080-elements-1.js |
| rpnClean | 2207 | 9 | — | 0080-elements-1.js |
| rpnItem | 2217 | 8 | — | 0080-elements-1.js |
| rpnLine | 2226 | 1 | — | 0080-elements-1.js |
| rpnFill | 2228 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2235 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2242 | 1 | — | 0080-elements-1.js |
| rpnSave | 2244 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2245 | 1 | — | 0080-elements-1.js |
| rpnKey | 2249 | 7 | — | 0080-elements-1.js |
| rpnArg | 2259 | 14 | — | 0080-elements-1.js |
| rpnWork | 2276 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2286 | 1 | — | 0080-elements-1.js |
| rpnTake | 2287 | 15 | — | 0080-elements-1.js |
| rpnOp | 2302 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2327 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2338 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2349 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2355 | 7 | — | 0080-elements-1.js |
| rpnShown | 2366 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2379 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2410 | 6 | — | 0080-elements-1.js |
| progRefresh | 2417 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2422 | 37 | — | 0080-elements-1.js |
| offerUndo | 2468 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2473 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2491 | 8 | — | 0080-elements-1.js |
| tgt | 2503 | 1 | — | 0080-elements-1.js |
| targetChanged | 2504 | 1 | — | 0080-elements-1.js |
| boxSelected | 2506 | 1 | — | 0080-elements-1.js |
| insert | 2507 | 32 | — | 0080-elements-1.js |
| naturalKey | 2544 | 17 | — | 0080-elements-1.js |
| naturalMove | 2563 | 11 | — | 0080-elements-1.js |
| mlOn | 2581 | 1 | — | 0080-elements-1.js |
| mlLoad | 2582 | 10 | — | 0080-elements-1.js |
| mlSetup | 2593 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2622 | 1 | — | 0080-elements-1.js |
| mlFromField | 2625 | 12 | — | 0080-elements-1.js |
| mlChanged | 2638 | 12 | — | 0080-elements-1.js |
| mlTidy | 2653 | 5 | — | 0080-elements-1.js |
| mlWords | 2659 | 5 | — | 0080-elements-1.js |
| mlTeX | 2669 | 15 | — | 0080-elements-1.js |
| mlInsert | 2685 | 11 | — | 0080-elements-1.js |
| mlAction | 2697 | 9 | — | 0080-elements-1.js |
| action | 2706 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2796 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2914 | 14 | — | 0080-elements-1.js |
| autosize | 2928 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2950 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2957 | 15 | — | 0080-elements-1.js |
| revealX | 2972 | 15 | — | 0080-elements-1.js |
| focusExpr | 2987 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3005 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3037 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3053 | 7 | — | 0090-elements-2.js |
| normalizeField | 3060 | 7 | — | 0090-elements-2.js |
| noteField | 3077 | 9 | — | 0090-elements-2.js |
| stepField | 3086 | 13 | — | 0090-elements-2.js |
| syncTyping | 3101 | 1 | — | 0090-elements-2.js |
| exprChanged | 3102 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3123 | 1 | — | 0090-elements-2.js |
| updateMathView | 3127 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3157 | 8 | — | 0090-elements-2.js |
| mathMarks | 3168 | 9 | — | 0090-elements-2.js |
| naturalSource | 3180 | 8 | — | 0090-elements-2.js |
| revealAt | 3188 | 10 | — | 0090-elements-2.js |
| revealIn | 3199 | 5 | — | 0090-elements-2.js |
| inputNotes | 3236 | 80 | — | 0090-elements-2.js |
| withNotes | 3317 | 10 | — | 0090-elements-2.js |
| previewFor | 3329 | 25 | — | 0090-elements-2.js |
| runPreview | 3354 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3391 | 16 | — | 0090-elements-2.js |
| shownText | 3408 | 6 | — | 0090-elements-2.js |
| displayResult | 3414 | 6 | — | 0090-elements-2.js |
| copyResultText | 3422 | 5 | — | 0090-elements-2.js |
| latexOf | 3430 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3464 | 20 | — | 0090-elements-2.js |
| ungroupText | 3486 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3492 | 4 | — | 0090-elements-2.js |
| resultText | 3496 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3507 | 40 | — | 0090-elements-2.js |
| supText | 3560 | 1 | — | 0090-elements-2.js |
| topApprox | 3562 | 13 | — | 0090-elements-2.js |
| resultLines | 3576 | 7 | — | 0090-elements-2.js |
| hasUnits | 3584 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3589 | 7 | — | 0090-elements-2.js |
| numberNodes | 3599 | 41 | — | 0090-elements-2.js |
| plainInto | 3641 | 13 | — | 0090-elements-2.js |
| groupText | 3660 | 14 | — | 0090-elements-2.js |
| mathWords | 3678 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3742 | 8 | — | 0090-elements-2.js |
| mjLoad | 3756 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3776 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3813 | 7 | — | 0090-elements-2.js |
| showResult | 3820 | 20 | — | 0090-elements-2.js |
| fitLines | 3842 | 27 | — | 0090-elements-2.js |
| mathResult | 3875 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4015 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4016 | 6 | — | 0090-elements-2.js |
| endsOpen | 4023 | 1 | — | 0090-elements-2.js |
| localMessage | 4024 | 13 | — | 0090-elements-2.js |
| sayable | 4045 | 1 | — | 0090-elements-2.js |
| POLE | 4046 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4047 | 1 | — | 0090-elements-2.js |
| typedCall | 4049 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4060 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4073 | 1 | — | 0100-giac-1.js |
| casKind | 4074 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4093 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4105 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4115 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4125 | 10 | — | 0100-giac-1.js |
| casHint | 4136 | 13 | — | 0100-giac-1.js |
| casLoad | 4152 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4156 | 9 | — | 0100-giac-1.js |
| casFailText | 4167 | 1 | — | 0100-giac-1.js |
| casPlain | 4174 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4175 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4180 | 6 | — | 0100-giac-1.js |
| casSame | 4188 | 5 | — | 0100-giac-1.js |
| casNum | 4209 | 6 | — | 0100-giac-1.js |
| casClose | 4217 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4222 | 1 | — | 0100-giac-1.js |
| listOf | 4223 | 1 | — | 0100-giac-1.js |
| casCheck | 4224 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4332 | 5 | — | 0100-giac-1.js |
| casDefinite | 4342 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4394 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4426 | 23 | — | 0100-giac-1.js |
| topSplit | 4450 | 9 | — | 0100-giac-1.js |
| casAngled | 4465 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4471 | 12 | — | 0100-giac-1.js |
| casTry | 4483 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4618 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4637 | 65 | — | 0100-giac-1.js |
| topArgs | 4703 | 10 | — | 0100-giac-1.js |
| engineForm | 4717 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4718 | 77 | — | 0100-giac-1.js |
| exactAgain | 4806 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4817 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4854 | 15 | — | 0100-giac-1.js |
| quantityName | 4869 | 1 | — | 0100-giac-1.js |
| dimText | 4871 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4883 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4888 | 25 | — | 0100-giac-1.js |
| showPreview | 4921 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4933 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4934 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4935 | 36 | — | 0100-giac-1.js |
| inchHint | 4974 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4985 | 1 | — | 0100-giac-1.js |
| symbolNote | 4988 | 20 | — | 0100-giac-1.js |
| inchNote | 5008 | 11 | — | 0100-giac-1.js |
| cutMessage | 5020 | 6 | — | 0100-giac-1.js |
| commit | 5038 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5050 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5315 | 1 | — | 0100-giac-1.js |
| keptStale | 5316 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5318 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5322 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5329 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5373 | 19 | — | 0100-giac-1.js |
| releaseKept | 5394 | 31 | kept | 0100-giac-1.js |
| keptCut | 5430 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5478 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5501 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5511 | 16 | — | 0100-giac-1.js |
| definitionMade | 5527 | 27 | — | 0100-giac-1.js |
| setInput | 5554 | 8 | — | 0100-giac-1.js |
| hasAns | 5568 | 1 | — | 0110-giac-2.js |
| ansResolved | 5569 | 13 | — | 0110-giac-2.js |
| ansAgain | 5587 | 22 | ansLater | 0110-giac-2.js |
| announce | 5632 | 7 | — | 0110-giac-2.js |
| formBoxes | 5665 | 1 | — | 0110-giac-2.js |
| cfRow | 5667 | 1 | — | 0110-giac-2.js |
| cfCol | 5668 | 1 | — | 0110-giac-2.js |
| cfOp | 5669 | 1 | — | 0110-giac-2.js |
| cfBig | 5670 | 1 | — | 0110-giac-2.js |
| cfT | 5671 | 1 | — | 0110-giac-2.js |
| cfLbl | 5672 | 1 | — | 0110-giac-2.js |
| textWidth | 5772 | 1 | — | 0110-giac-2.js |
| cfTeX | 5774 | 1 | — | 0110-giac-2.js |
| renderTeX | 5775 | 4 | — | 0110-giac-2.js |
| scanBox | 5783 | 11 | — | 0110-giac-2.js |
| boxText | 5795 | 5 | — | 0110-giac-2.js |
| isName | 5800 | 1 | — | 0110-giac-2.js |
| asUnknown | 5803 | 5 | — | 0110-giac-2.js |
| formUnknown | 5811 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5813 | 9 | — | 0110-giac-2.js |
| formVar | 5823 | 5 | — | 0110-giac-2.js |
| formValue | 5828 | 10 | — | 0110-giac-2.js |
| eqNames | 5839 | 4 | — | 0110-giac-2.js |
| countEq | 5843 | 1 | — | 0110-giac-2.js |
| formProblems | 5845 | 36 | — | 0110-giac-2.js |
| formMissing | 5882 | 9 | — | 0110-giac-2.js |
| openForm | 5892 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6013 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6075 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6099 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6149 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6153 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6188 | 7 | — | 0110-giac-2.js |
| showCellPos | 6195 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6200 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6228 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6238 | 1 | — | 0110-giac-2.js |
| buildEquations | 6239 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6273 | 2 | — | 0110-giac-2.js |
| removeEquation | 6275 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6286 | 6 | — | 0110-giac-2.js |
| eqSide | 6293 | 5 | — | 0110-giac-2.js |
| solveExpr | 6298 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6312 | 4 | — | 0110-giac-2.js |
| closeForm | 6316 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6328 | 4 | — | 0110-giac-2.js |
| focusBox | 6335 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6344 | 11 | — | 0110-giac-2.js |
| formEnter | 6358 | 17 | — | 0110-giac-2.js |
| formChanged | 6375 | 63 | — | 0110-giac-2.js |
| revealResult | 6442 | 14 | — | 0110-giac-2.js |
| formInsert | 6457 | 17 | — | 0110-giac-2.js |
| formCalculate | 6474 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6507 | 8 | — | 0110-giac-2.js |
| formRestore | 6515 | 8 | — | 0110-giac-2.js |
| formRemember | 6524 | 19 | — | 0110-giac-2.js |
| keepDraft | 6546 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6551 | 5 | — | 0110-giac-2.js |
| formStep | 6557 | 14 | — | 0110-giac-2.js |
| formClear | 6571 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6582 | 23 | — | 0110-giac-2.js |
| matrixCells | 6606 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6616 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6629 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6646 | 11 | — | 0110-giac-2.js |
| pasteValue | 6659 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6667 | 10 | — | 0110-giac-2.js |
| pastedValues | 6678 | 12 | — | 0110-giac-2.js |
| pasteText | 6692 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6698 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6765 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6774 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6803 | 27 | — | 0110-giac-2.js |
| parseBlock | 6830 | 17 | — | 0110-giac-2.js |
| formPaste | 6847 | 42 | — | 0110-giac-2.js |
| splitTop | 6891 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6902 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6945 | 8 | — | 0110-giac-2.js |
| hasX | 6959 | 1 | — | 0110-giac-2.js |
| hasVar | 6960 | 1 | — | 0110-giac-2.js |
| r6 | 6961 | 1 | — | 0110-giac-2.js |
| eqVars | 6962 | 4 | — | 0110-giac-2.js |
| formGraphable | 6966 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6986 | 11 | — | 0110-giac-2.js |
| around | 6997 | 1 | — | 0110-giac-2.js |
| pairText | 6998 | 1 | — | 0110-giac-2.js |
| formGraph | 6999 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7083 | 11 | — | 0120-giac-3.js |
| plotSystem | 7095 | 15 | — | 0120-giac-3.js |
| matrixRows | 7121 | 15 | — | 0120-giac-3.js |
| graphRoute | 7136 | 32 | — | 0120-giac-3.js |
| graphOf | 7168 | 23 | — | 0120-giac-3.js |
| graphLabel | 7192 | 2 | — | 0120-giac-3.js |
| plottable | 7199 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7208 | 1 | — | 0120-giac-3.js |
| beforeClose | 7210 | 4 | — | 0120-giac-3.js |
| selectBox | 7216 | 17 | — | 0120-giac-3.js |
| firstPart | 7235 | 5 | — | 0120-giac-3.js |
| referenceParts | 7253 | 1 | — | 0120-giac-3.js |
| referenceText | 7254 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7255 | 1 | — | 0120-giac-3.js |
| lineRefs | 7257 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7258 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7280 | 16 | — | 0120-giac-3.js |
| rowValue | 7301 | 7 | — | 0120-giac-3.js |
| insertText | 7311 | 7 | — | 0120-giac-3.js |
| wrapValue | 7318 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7332 | 7 | — | 0120-giac-3.js |
| roundHowText | 7340 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7346 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7371 | 4 | — | 0120-giac-3.js |
| halfUlp | 7376 | 5 | — | 0120-giac-3.js |
| keptValue | 7388 | 7 | — | 0120-giac-3.js |
| applyUnc | 7397 | 10 | — | 0120-giac-3.js |
| settlePM | 7411 | 1 | — | 0120-giac-3.js |
| settleUnc | 7416 | 21 | — | 0120-giac-3.js |
| pmRight | 7455 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7456 | 1 | — | 0120-giac-3.js |
| lossKind | 7457 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7472 | 1 | — | 0120-giac-3.js |
| lossFound | 7475 | 17 | — | 0120-giac-3.js |
| settleLoss | 7494 | 31 | — | 0120-giac-3.js |
| lossPreview | 7527 | 6 | — | 0120-giac-3.js |
| decParts | 7535 | 6 | — | 0120-giac-3.js |
| sigDigits | 7542 | 1 | — | 0120-giac-3.js |
| roundSig | 7544 | 12 | — | 0120-giac-3.js |
| decAgree | 7557 | 7 | — | 0120-giac-3.js |
| curPrecision | 7565 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7569 | 1 | — | 0120-giac-3.js |
| ansBack | 7585 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7604 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7607 | 1 | — | 0120-giac-3.js |
| bigTried | 7608 | 1 | — | 0120-giac-3.js |
| hpGet | 7609 | 1 | — | 0120-giac-3.js |
| selUnc | 7613 | 5 | — | 0120-giac-3.js |
| lineUsable | 7619 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7621 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7625 | 5 | — | 0120-giac-3.js |
| refApprox | 7631 | 10 | — | 0120-giac-3.js |
| refineRefs | 7645 | 30 | — | 0120-giac-3.js |
| lineAgain | 7680 | 1 | — | 0120-giac-3.js |
| bigExact | 7681 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7723 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7735 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7741 | 4 | — | 0120-giac-3.js |
| insertResult | 7746 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7784 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7793 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7795 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7801 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7802 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7810 | 1 | — | 0120-giac-3.js |
| renderHistory | 7818 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7857 | 4 | — | 0120-giac-3.js |
| drawOlder | 7861 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7876 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7880 | 12 | — | 0120-giac-3.js |
| historyItem | 7893 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7956 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7982 | 16 | — | 0120-giac-3.js |
| oneItems | 8003 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8004 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8005 | 11 | — | 0120-giac-3.js |
| oneLines | 8016 | 14 | — | 0120-giac-3.js |
| edgeFade | 8032 | 6 | — | 0120-giac-3.js |
| fadeSel | 8042 | 1 | — | 0120-giac-3.js |
| fadesIn | 8043 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8056 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8065 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8091 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8142 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8143 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8151 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8185 | 89 | — | 0120-giac-3.js |
| functionOfX | 8277 | 8 | — | 0120-giac-3.js |
| outerParens | 8286 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8305 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8364 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8374 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8384 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8397 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8401 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8413 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8424 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8427 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8447 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8453 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8454 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8461 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8488 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8508 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8621 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8663 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8852 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8917 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8949 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8969 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10081 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10093 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10116 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10119 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10123 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10140 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10141 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10153 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10164 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10226 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10265 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10380 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10422 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10429 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10430 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10443 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10444 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10445 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10451 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10477 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10485 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10551 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10593 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10602 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10611 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10620 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10630 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10644 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10660 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10665 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10677 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10678 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10679 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10681 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10684 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10691 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10703 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10704 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10706 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10715 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10718 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10729 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10730 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10747 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10762 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10763 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10765 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10812 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10830 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10838 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10859 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10860 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10871 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10884 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10918 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10932 | 150 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11083 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11092 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11110 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11119 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11140 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11146 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11167 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11173 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11183 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11198 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11230 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11235 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11274 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11293 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11337 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11404 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11412 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11432 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11437 | 14 | — | 0160-examples.js |
| runStarter | 11451 | 6 | nextOpts | 0160-examples.js |
| useExample | 11599 | 5 | — | 0160-examples.js |
| openExamples | 11604 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11638 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11673 | 7 | — | 0170-catalogs.js |
| catName | 11717 | 1 | — | 0170-catalogs.js |
| openCatalog | 11836 | 73 | — | 0170-catalogs.js |
| catalogRow | 11909 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11942 | 11 | — | 0170-catalogs.js |
| useItem | 11953 | 5 | — | 0170-catalogs.js |
| unitText | 11995 | 5 | — | 0170-catalogs.js |
| loadSugData | 12000 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12007 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12035 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12051 | 15 | — | 0170-catalogs.js |
| unitsIn | 12068 | 14 | — | 0170-catalogs.js |
| unitNote | 12082 | 1 | — | 0170-catalogs.js |
| conversionChips | 12084 | 13 | — | 0170-catalogs.js |
| nameChips | 12099 | 40 | — | 0170-catalogs.js |
| unitCategory | 12140 | 4 | — | 0170-catalogs.js |
| showSuggest | 12144 | 11 | — | 0170-catalogs.js |
| applySuggest | 12156 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12177 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12217 | 62 | — | 0170-catalogs.js |
| argContext | 12284 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12302 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12337 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12365 | 1 | — | 0180-plot.js |
| topParts | 12367 | 12 | — | 0180-plot.js |
| topEquals | 12380 | 9 | — | 0180-plot.js |
| lineItems | 12392 | 28 | — | 0180-plot.js |
| equal2dKey | 12424 | 1 | — | 0180-plot.js |
| equal2dFor | 12425 | 9 | — | 0180-plot.js |
| plotItems | 12434 | 7 | — | 0180-plot.js |
| itemDefines | 12444 | 1 | — | 0180-plot.js |
| boxKind | 12458 | 1 | — | 0180-plot.js |
| tRange | 12460 | 1 | — | 0180-plot.js |
| sampleCurve | 12462 | 27 | — | 0180-plot.js |
| marchCells | 12491 | 48 | — | 0180-plot.js |
| gridAxis | 12539 | 1 | — | 0180-plot.js |
| computeImplicit | 12541 | 50 | — | 0180-plot.js |
| implicitWindow | 12592 | 8 | — | 0180-plot.js |
| shownExpr | 12603 | 1 | — | 0180-plot.js |
| setItems | 12604 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12644 | 1 | — | 0190-sliders.js |
| sliderLetters | 12646 | 13 | — | 0190-sliders.js |
| withSliders | 12660 | 4 | — | 0190-sliders.js |
| sliderOf | 12667 | 9 | — | 0190-sliders.js |
| sliderSet | 12676 | 5 | — | 0190-sliders.js |
| sliderNum | 12682 | 5 | — | 0190-sliders.js |
| sliderValues | 12687 | 5 | — | 0190-sliders.js |
| sliderShown | 12692 | 1 | — | 0190-sliders.js |
| sliderBox | 12695 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12821 | 22 | — | 0190-sliders.js |
| sliderGif | 12845 | 39 | — | 0190-sliders.js |
| frameWithBand | 12885 | 12 | — | 0190-sliders.js |
| closedCurve | 12899 | 6 | — | 0190-sliders.js |
| selfCrossings | 12911 | 35 | — | 0190-sliders.js |
| crossesItself | 12946 | 38 | — | 0190-sliders.js |
| overlapShare | 12987 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13023 | 1 | — | 0190-sliders.js |
| curveValue | 13024 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13038 | 23 | — | 0190-sliders.js |
| computeCurves | 13061 | 9 | — | 0190-sliders.js |
| curvesBox | 13071 | 8 | — | 0190-sliders.js |
| drawCurves | 13079 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13099 | 10 | — | 0190-sliders.js |
| openPlot | 13109 | 197 | — | 0190-sliders.js |
| openPlotWith | 13314 | 30 | — | 0190-sliders.js |
| askEngine | 13350 | 4 | — | 0190-sliders.js |
| numValue | 13358 | 4 | — | 0190-sliders.js |
| exactText | 13363 | 4 | — | 0190-sliders.js |
| applyPending | 13368 | 45 | — | 0190-sliders.js |
| compute | 13413 | 92 | — | 0190-sliders.js |
| autoView | 13505 | 50 | — | 0190-sliders.js |
| ctlRoom | 13556 | 4 | — | 0190-sliders.js |
| withoutRoom | 13561 | 5 | — | 0190-sliders.js |
| gifRoom | 13567 | 5 | — | 0190-sliders.js |
| niceStep | 13572 | 6 | — | 0190-sliders.js |
| engineNum | 13579 | 3 | — | 0190-sliders.js |
| fmt | 13583 | 7 | — | 0190-sliders.js |
| gridValues | 13592 | 8 | — | 0190-sliders.js |
| viewOk | 13601 | 4 | — | 0190-sliders.js |
| draw | 13605 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13716 | 27 | — | 0190-sliders.js |
| shortValue | 13745 | 10 | — | 0190-sliders.js |
| zoom | 13755 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13786 | 134 | — | 0190-sliders.js |
| showPoint | 13920 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13946 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13995 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13996 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14001 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14017 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14021 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14022 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14037 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14064 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14074 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14095 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14152 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14154 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14163 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14174 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14185 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14196 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14220 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14233 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14254 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14268 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14287 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14305 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14307 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14320 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14347 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14349 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14354 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14367 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14377 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14396 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14419 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14425 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14432 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14451 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14477 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14489 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14502 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14509 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14510 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14512 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14513 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14519 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14536 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14563 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14631 | 56 | — | 0230-area.js |
| syncAreaBox | 14688 | 8 | — | 0230-area.js |
| setAreaOpen | 14698 | 11 | — | 0230-area.js |
| revToggled | 14711 | 11 | — | 0230-area.js |
| revFailed | 14730 | 6 | — | 0230-area.js |
| revLit | 14736 | 1 | — | 0230-area.js |
| revTo3d | 14737 | 25 | — | 0230-area.js |
| revHint | 14764 | 5 | — | 0230-area.js |
| revReady | 14771 | 7 | — | 0230-area.js |
| buildShapes | 14782 | 27 | — | 0230-area.js |
| buildShapes2d | 14809 | 1 | — | 0230-area.js |
| drawShape2d | 14812 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14823 | 19 | — | 0230-area.js |
| areaG | 14842 | 1 | — | 0230-area.js |
| areaTyped | 14846 | 1 | — | 0230-area.js |
| areaPairChanged | 14847 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14914 | 16 | — | 0230-area.js |
| findCrossings | 14932 | 32 | — | 0230-area.js |
| niceNumber | 14966 | 14 | — | 0230-area.js |
| short | 14980 | 1 | — | 0230-area.js |
| numberPart | 14982 | 4 | — | 0230-area.js |
| splitRoots | 14987 | 8 | — | 0230-area.js |
| computeArea | 14998 | 10 | — | 0230-area.js |
| areaKey | 15009 | 4 | — | 0230-area.js |
| showAreaMode | 15013 | 7 | — | 0230-area.js |
| setAreaMode | 15020 | 11 | — | 0230-area.js |
| revealArea | 15032 | 9 | — | 0230-area.js |
| computeAreaOnly | 15042 | 72 | — | 0230-area.js |
| numberPartVec | 15114 | 1 | — | 0230-area.js |
| seriesY | 15117 | 11 | — | 0230-area.js |
| drawArea | 15128 | 88 | — | 0230-area.js |
| fmtK | 15217 | 5 | — | 0230-area.js |
| revState | 15223 | 4 | — | 0230-area.js |
| revUndoable | 15227 | 12 | — | 0230-area.js |
| revRestore | 15239 | 7 | — | 0230-area.js |
| revOpen | 15247 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15266 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15267 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15269 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15274 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15284 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15287 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15300 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15334 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15341 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15349 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15369 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15379 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15383 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15438 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15440 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15578 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15605 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15685 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15829 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15861 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15874 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15890 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15891 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15893 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15905 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15918 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15925 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15929 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15940 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16146 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16163 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16329 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16347 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16350 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16374 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16394 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16401 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16426 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16439 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16505 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16619 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16654 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16667 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16697 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16719 | 1 | — | 0260-volume.js |
| shapeTo3d | 16721 | 7 | — | 0260-volume.js |
| buildVolume3d | 16728 | 143 | — | 0260-volume.js |
| volumeAuto | 16873 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16885 | 6 | — | 0260-volume.js |
| drawSphere | 16893 | 25 | — | 0260-volume.js |
| clearVolume | 16919 | 8 | — | 0260-volume.js |
| setVolumeShade | 16929 | 15 | — | 0260-volume.js |
| solidNow | 16952 | 7 | — | 0260-volume.js |
| showSolidValues | 16959 | 17 | — | 0260-volume.js |
| solidRefresh | 16977 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16982 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16989 | 30 | — | 0260-volume.js |
| volumeSetup | 17020 | 10 | — | 0260-volume.js |
| realRegion | 17040 | 9 | — | 0260-volume.js |
| findRealRegion | 17049 | 58 | — | 0260-volume.js |
| signChanges | 17108 | 9 | — | 0260-volume.js |
| polar | 17117 | 1 | — | 0260-volume.js |
| regionExpr | 17120 | 6 | — | 0260-volume.js |
| regionNumeric | 17128 | 10 | — | 0260-volume.js |
| regionDigits | 17139 | 1 | — | 0260-volume.js |
| regionExact | 17145 | 1 | — | 0260-volume.js |
| regionIntegral | 17148 | 9 | — | 0260-volume.js |
| aboutValue | 17158 | 1 | — | 0260-volume.js |
| computeVolume | 17161 | 32 | — | 0260-volume.js |
| encOffer | 17196 | 9 | — | 0260-volume.js |
| computeSurface | 17207 | 64 | — | 0260-volume.js |
| encD | 17294 | 1 | — | 0260-volume.js |
| encGrid | 17296 | 5 | — | 0260-volume.js |
| encParts | 17302 | 22 | — | 0260-volume.js |
| encEdge | 17326 | 14 | — | 0260-volume.js |
| nearSimples | 17341 | 12 | — | 0260-volume.js |
| nearSimple | 17353 | 1 | — | 0260-volume.js |
| shiftSq | 17355 | 1 | — | 0260-volume.js |
| encValues | 17357 | 1 | — | 0260-volume.js |
| encRound | 17359 | 39 | — | 0260-volume.js |
| encRect | 17400 | 33 | — | 0260-volume.js |
| encSum | 17435 | 28 | — | 0260-volume.js |
| encNumeric | 17465 | 6 | — | 0260-volume.js |
| encText | 17472 | 12 | — | 0260-volume.js |
| encExpr | 17486 | 13 | — | 0260-volume.js |
| encIntegral | 17501 | 20 | — | 0260-volume.js |
| encRegion | 17524 | 34 | — | 0260-volume.js |
| computeEnclosed | 17559 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17649 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17650 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17664 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17681 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17683 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17782 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17854 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17871 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17871 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17873 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17880 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17895 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17903 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17909 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17943 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17953 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17965 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18049 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18055 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18073 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18146 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18148 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18157 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18182 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18213 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18279 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18299 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18312 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18323 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18324 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18330 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18380 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18381 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18387 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18411 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18420 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18451 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18458 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18461 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18468 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18486 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18490 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18513 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18520 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18525 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18526 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18706 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18719 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18769 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18777 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18793 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18827 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18845 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18846 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18853 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18859 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18871 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18876 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18891 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18910 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18931 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18981 | 10 | — | 0290-3d-plot-1.js |
| labText | 18992 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18995 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18996 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19007 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19022 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19027 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19046 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19061 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19090 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19092 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19094 | 1 | — | 0290-3d-plot-1.js |
| digits | 19096 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19106 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19110 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19117 | 29 | — | 0290-3d-plot-1.js |
| digText | 19147 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19156 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19158 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19160 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19164 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19176 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19256 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19265 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19281 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19288 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19457 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19484 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19513 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19534 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19546 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19559 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19572 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19632 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19635 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19664 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19742 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19773 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19815 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19861 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19868 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19874 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19883 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19888 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19894 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19895 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19896 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19900 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19901 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19902 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19910 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19962 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19986 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20043 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20073 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20104 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20128 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20135 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20190 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20197 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20408 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20427 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20470 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20473 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20474 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20476 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20480 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20486 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20601 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20649 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20669 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20804 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20817 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20874 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20995 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21160 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21203 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21403 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21424 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21426 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21437 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21456 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21487 | 1 | — | 0310-3d-plot-3.js |
| pp | 21489 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21492 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21499 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21509 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21516 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21554 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21594 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21602 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21609 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21639 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21641 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21648 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21665 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21679 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21754 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21869 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21939 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21968 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22021 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22046 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22105 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22117 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22369 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22373 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23156 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23169 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23190 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23221 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23441 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23442 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23444 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23453 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23454 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23456 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23459 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23460 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23466 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23477 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23478 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23491 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23524 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23536 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23556 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23579 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23603 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23624 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23639 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23659 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23684 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23694 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23717 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23746 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24270 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24276 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24278 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24297 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24355 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24359 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24365 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24373 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24385 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24587 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24590 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24593 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24594 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24595 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24621 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24628 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24640 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24649 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24669 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24692 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24698 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24702 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24721 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24759 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24803 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24837 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24839 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24840 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24846 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24848 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24860 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24873 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24885 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24896 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24915 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24928 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24950 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24957 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24969 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24974 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25019 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25047 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25062 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25099 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25167 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25378 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25403 | 14 | — | 0380-user-definitions.js |
| noteNames | 25418 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25434 | 26 | — | 0380-user-definitions.js |
| renameDef | 25464 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25473 | 1 | — | 0380-user-definitions.js |
| openDefs | 25474 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25621 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25629 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25648 | 9 | — | 0390-exchange-rates.js |
| openRates | 25657 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25691 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25701 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25702 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25711 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25722 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25732 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25776 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25796 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25807 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25820 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25833 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25834 | 28 | — | 0400-history-search-selection.js |
| selKey | 25867 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25868 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25892 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25917 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25925 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25953 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25961 | 12 | — | 0400-history-search-selection.js |
| selMore | 25973 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26046 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26051 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26063 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26064 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26080 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26089 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26114 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26139 | 12 | — | 0410-memory-keys.js |
| showMemory | 26151 | 6 | — | 0410-memory-keys.js |
| memOp | 26163 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26180 | 3 | — | 0410-memory-keys.js |
| memAdd | 26183 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26233 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26250 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26260 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26266 | 5 | — | 0420-what-is-new.js |
| closeNews | 26273 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26274 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26319 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26342 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26343 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26346 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26357 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26359 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26388 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26398 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26403 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26412 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26462 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26464 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26480 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26489 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26498 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26516 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26538 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26556 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26565 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26582 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26585 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26591 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26600 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26610 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26621 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26644 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26665 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26666 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26680 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26686 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26692 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26707 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26811 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26818 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26846 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26852 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26861 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26868 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26877 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26882 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26887 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26888 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26889 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26898 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26903 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26914 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26921 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26945 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26948 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26965 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26996 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27003 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27006 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27009 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27013 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27024 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27043 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27258 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27276 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27278 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27286 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27289 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27298 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27305 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27312 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27340 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27341 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27345 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27357 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27371 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27433 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27466 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27555 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27568 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27601 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27664 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27666 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27702 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27709 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27711 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27712 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27714 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27714 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27715 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27717 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27719 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27727 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27727 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27730 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27735 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27748 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27754 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27762 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27823 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27833 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27843 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27946 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28021 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28071 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28144 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28184 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28189 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28195 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28253 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28262 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28290 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28336 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28355 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28361 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28367 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28413 | 1 | — | 0450-conversion.js |
| fuelFrom | 28414 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28417 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28436 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28438 | 5 | — | 0460-statistics-1.js |
| statNum | 28444 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28459 | 5 | — | 0460-statistics-1.js |
| statVal | 28468 | 4 | — | 0460-statistics-1.js |
| statPlain | 28480 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28491 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28503 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28515 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28528 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28535 | 4 | — | 0460-statistics-1.js |
| statMedian | 28545 | 1 | — | 0460-statistics-1.js |
| statSum | 28549 | 5 | — | 0460-statistics-1.js |
| statOne | 28555 | 17 | — | 0460-statistics-1.js |
| allSame | 28575 | 1 | — | 0460-statistics-1.js |
| statLine | 28578 | 17 | — | 0460-statistics-1.js |
| statR2 | 28597 | 10 | — | 0460-statistics-1.js |
| statModels | 28608 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28727 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28737 | 14 | — | 0460-statistics-1.js |
| slipKey | 28779 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28781 | 155 | — | 0460-statistics-1.js |
| importDecode | 28951 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28968 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28989 | 7 | — | 0460-statistics-1.js |
| importParse | 28997 | 33 | — | 0460-statistics-1.js |
| importFailText | 29030 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29041 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29056 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29131 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29155 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29161 | 2 | — | 0460-statistics-1.js |
| noteWord | 29164 | 1 | — | 0460-statistics-1.js |
| noteUses | 29166 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29180 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29843 | 9 | — | 0460-statistics-1.js |
| DISTS | 29853 | 7 | — | 0460-statistics-1.js |
| distCheck | 29862 | 7 | — | 0460-statistics-1.js |
| distPdf | 29870 | 14 | — | 0460-statistics-1.js |
| distMoments | 29905 | 7 | — | 0470-statistics-2.js |
| distRange | 29912 | 8 | — | 0470-statistics-2.js |
| distExpr | 29926 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29943 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29986 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30014 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30030 | 8 | — | 0470-statistics-2.js |
| tickNum | 30038 | 1 | — | 0470-statistics-2.js |
| binStep | 30042 | 10 | — | 0470-statistics-2.js |
| statPoly | 30053 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30074 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30076 | 1 | — | 0470-statistics-2.js |
| statsNow | 30082 | 1 | — | 0470-statistics-2.js |
| statsWith | 30089 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30101 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30124 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30138 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30875 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31240 | 1 | — | 0480-tools-1.js |
| toolMatches | 31241 | 6 | — | 0480-tools-1.js |
| toolTexts | 31252 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31265 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31274 | 4 | — | 0480-tools-1.js |
| toolMoment | 31283 | 1 | — | 0480-tools-1.js |
| toolCopy | 31284 | 1 | — | 0480-tools-1.js |
| toolKeep | 31285 | 1 | — | 0480-tools-1.js |
| toolMemo | 31287 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31288 | 1 | — | 0480-tools-1.js |
| itApi | 31289 | 8 | — | 0480-tools-1.js |
| loadCAD | 31298 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31304 | 4 | — | 0480-tools-1.js |
| cadApi | 31308 | 12 | — | 0480-tools-1.js |
| openCAD | 31320 | 4 | — | 0480-tools-1.js |
| pickCad | 31326 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31351 | 8 | — | 0480-tools-1.js |
| cadArrived | 31359 | 26 | — | 0480-tools-1.js |
| loadAR | 31386 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31389 | 4 | — | 0480-tools-1.js |
| arApi | 31395 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31402 | 3 | — | 0480-tools-1.js |
| loadTech | 31408 | 4 | — | 0480-tools-1.js |
| jsonOf | 31412 | 1 | — | 0480-tools-1.js |
| techApi | 31413 | 23 | — | 0480-tools-1.js |
| openTech | 31436 | 3 | — | 0480-tools-1.js |
| addToolLine | 31441 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31454 | 1 | — | 0480-tools-1.js |
| itKindOf | 31459 | 15 | — | 0480-tools-1.js |
| itWork | 31474 | 4 | — | 0480-tools-1.js |
| itPreview | 31479 | 8 | — | 0480-tools-1.js |
| itCommit | 31488 | 8 | — | 0480-tools-1.js |
| updateItBand | 31499 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31515 | 3 | — | 0480-tools-1.js |
| useTool | 31518 | 11 | — | 0480-tools-1.js |
| toolRow | 31529 | 5 | — | 0480-tools-1.js |
| openTools | 31534 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31577 | 2 | — | 0480-tools-1.js |
| PV | 31580 | 23 | — | 0480-tools-1.js |
| PHYS | 31605 | 144 | — | 0480-tools-1.js |
| sigDigits | 31750 | 8 | — | 0480-tools-1.js |
| sigRound | 31760 | 13 | — | 0480-tools-1.js |
| unitShow | 31774 | 1 | — | 0480-tools-1.js |
| supNum | 31775 | 1 | — | 0480-tools-1.js |
| unitDim | 31778 | 8 | — | 0480-tools-1.js |
| physValue | 31788 | 11 | — | 0480-tools-1.js |
| physParse | 31800 | 6 | — | 0480-tools-1.js |
| physSolve | 31807 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31847 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32046 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32047 | 1 | — | 0480-tools-1.js |
| prRng | 32050 | 5 | — | 0480-tools-1.js |
| prGcd | 32055 | 1 | — | 0480-tools-1.js |
| prQ | 32056 | 1 | — | 0480-tools-1.js |
| prQtext | 32057 | 1 | — | 0480-tools-1.js |
| prPoly | 32060 | 9 | — | 0480-tools-1.js |
| prMake | 32070 | 75 | — | 0480-tools-1.js |
| prSteps | 32146 | 1 | — | 0480-tools-1.js |
| prAsk | 32147 | 6 | — | 0480-tools-1.js |
| prAnswer | 32154 | 8 | — | 0480-tools-1.js |
| prParts | 32163 | 7 | — | 0480-tools-1.js |
| prJudge | 32171 | 23 | — | 0480-tools-1.js |
| prHint | 32195 | 11 | — | 0480-tools-1.js |
| prRedo | 32206 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32207 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32208 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32212 | 2 | — | 0480-tools-1.js |
| prIsIT | 32214 | 1 | — | 0480-tools-1.js |
| prSub | 32215 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32216 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32217 | 76 | — | 0480-tools-1.js |
| prAskIT | 32293 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32319 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32331 | 18 | — | 0480-tools-1.js |
| prHintIT | 32350 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32378 | 32 | — | 0480-tools-1.js |
| itGoName | 32526 | 6 | — | 0490-tools-2.js |
| itGo | 32532 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32537 | 23 | — | 0490-tools-2.js |
| openITIndex | 32560 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32574 | 13 | — | 0490-tools-2.js |
| prPrint | 32587 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32597 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32707 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32791 | 1 | — | 0490-tools-2.js |
| cardOf | 32800 | 1 | — | 0490-tools-2.js |
| levelName | 32801 | 1 | — | 0490-tools-2.js |
| openLearn | 32802 | 30 | — | 0490-tools-2.js |
| cardGraph | 32833 | 34 | — | 0490-tools-2.js |
| cardExample | 32870 | 18 | — | 0490-tools-2.js |
| cardSection | 32888 | 1 | — | 0490-tools-2.js |
| symLearned | 32905 | 1 | — | 0490-tools-2.js |
| symDictInto | 32906 | 26 | — | 0490-tools-2.js |
| symExample | 32934 | 5 | — | 0490-tools-2.js |
| symSlider | 32940 | 25 | — | 0490-tools-2.js |
| openSymCard | 32966 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32993 | 33 | — | 0490-tools-2.js |
| openCard | 33027 | 34 | — | 0490-tools-2.js |
| autoArgs | 33062 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33072 | 27 | — | 0490-tools-2.js |
| keyWhere | 33103 | 8 | — | 0490-tools-2.js |
| howShown | 33111 | 1 | — | 0490-tools-2.js |
| howGo | 33112 | 1 | — | 0490-tools-2.js |
| howRow | 33113 | 9 | — | 0490-tools-2.js |
| cardForLine | 33123 | 24 | — | 0490-tools-2.js |
| cardKeys | 33148 | 1 | — | 0490-tools-2.js |
| cardHow | 33153 | 7 | — | 0490-tools-2.js |
| lsE | 33161 | 1 | — | 0490-tools-2.js |
| lsS | 33162 | 1 | — | 0490-tools-2.js |
| lessonFill | 33173 | 10 | — | 0490-tools-2.js |
| prHow | 33184 | 1 | — | 0490-tools-2.js |
| unitSheet | 33187 | 10 | — | 0490-tools-2.js |
| newestLine | 33200 | 1 | — | 0490-tools-2.js |
| openToolId | 33201 | 1 | — | 0490-tools-2.js |
| open3dTry | 33202 | 7 | — | 0490-tools-2.js |
| needLine | 33209 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33210 | 36 | — | 0490-tools-2.js |
| openAppCard | 33246 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33265 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33270 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33278 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33290 | 8 | — | 0500-lists.js |
| openLists | 33298 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33308 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33367 | 2 | — | 0510-result-actions.js |
| copyActs | 33369 | 1 | — | 0510-result-actions.js |
| valueSheet | 33370 | 6 | — | 0510-result-actions.js |
| resultSheet | 33378 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33392 | 7 | — | 0510-result-actions.js |
| keepResult | 33404 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33571 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33773 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33809 | 10 | — | 0520-settings.js |
| fitBar | 33825 | 8 | — | 0520-settings.js |
| fitEntry | 33843 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33859 | 10 | — | 0520-settings.js |
| precisionSheet | 33870 | 14 | — | 0520-settings.js |
| cycle | 33884 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33910 | 5 | — | 0530-about.js |
| shareApp | 33916 | 6 | — | 0530-about.js |
| sendFeedback | 33924 | 9 | — | 0530-about.js |
| openAbout | 33933 | 51 | — | 0530-about.js |
| loadLicenses | 33985 | 10 | — | 0530-about.js |
| openLicenses | 33995 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34025 | 1 | — | 0540-pro.js |
| proPrompt | 34031 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34068 | 5 | — | 0540-pro.js |
| openTerms | 34076 | 1 | — | 0540-pro.js |
| cautionLine | 34082 | 4 | — | 0540-pro.js |
| joinSentences | 34087 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34092 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34104 | 1 | — | 0540-pro.js |
| PRO_LINE | 34106 | 24 | — | 0540-pro.js |
| PRO_INFO | 34131 | 32 | — | 0540-pro.js |
| proFeatures | 34167 | 7 | — | 0540-pro.js |
| proIco | 34197 | 6 | — | 0540-pro.js |
| freeFeatures | 34204 | 6 | — | 0540-pro.js |
| openPro | 34210 | 7 | — | 0540-pro.js |
| proStrip | 34221 | 18 | — | 0540-pro.js |
| fillPro | 34239 | 78 | — | 0540-pro.js |
| buyPro | 34317 | 4 | — | 0540-pro.js |
| restorePro | 34321 | 5 | — | 0540-pro.js |
| proChanged | 34327 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34343 | 30 | — | 0550-export.js |
| plainNumber | 34378 | 4 | — | 0550-export.js |
| clearHistImport | 34390 | 4 | histImport | 0550-export.js |
| importHistory | 34394 | 6 | histImport | 0550-export.js |
| csvContext | 34415 | 6 | — | 0550-export.js |
| readContext | 34421 | 13 | — | 0550-export.js |
| mapSnapshot | 34434 | 1 | — | 0550-export.js |
| fitFormOk | 34439 | 1 | — | 0550-export.js |
| histArith | 34445 | 28 | — | 0550-export.js |
| histValueOk | 34473 | 1 | — | 0550-export.js |
| histDec | 34481 | 1 | — | 0550-export.js |
| histKindCell | 34489 | 1 | — | 0550-export.js |
| histValueCell | 34496 | 1 | — | 0550-export.js |
| histSolFits | 34499 | 9 | — | 0550-export.js |
| histValueFits | 34511 | 21 | — | 0550-export.js |
| histToolFromFile | 34536 | 15 | — | 0550-export.js |
| histKeyExpr | 34552 | 1 | — | 0550-export.js |
| histFromComma | 34554 | 7 | — | 0550-export.js |
| histFromFile | 34565 | 6 | — | 0550-export.js |
| histExprFromFile | 34574 | 4 | — | 0550-export.js |
| histMinute | 34580 | 1 | — | 0550-export.js |
| histFileSame | 34593 | 23 | — | 0550-export.js |
| histAnswerKey | 34619 | 6 | — | 0550-export.js |
| histSameLine | 34628 | 2 | — | 0550-export.js |
| renumberRead | 34634 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34649 | 6 | — | 0550-export.js |
| parseHistoryFile | 34656 | 91 | — | 0550-export.js |
| histCsvKey | 34772 | 1 | — | 0550-export.js |
| readHistoryFile | 34781 | 85 | histPinned | 0550-export.js |
| historyFileText | 34870 | 1 | — | 0550-export.js |
| exportHistory | 34873 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34904 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34909 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34917 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34927 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34933 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34942 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34960 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34990 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35013 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35020 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35055 | 7 | — | 0570-back-pause.js |
| resetKeys | 35066 | 5 | — | 0570-back-pause.js |
| resetSheet | 35071 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35096 | 12 | — | 0570-back-pause.js |
| undoReady | 35110 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35114 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35116 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35119 | 7 | — | 0570-back-pause.js |
| resetAll | 35126 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35156 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35162 | 10 | — | 0570-back-pause.js |
| resetUndo | 35172 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35232 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35241 | 4 | — | 0570-back-pause.js |
| plainObj | 35245 | 1 | — | 0570-back-pause.js |
| keptInner | 35247 | 1 | — | 0570-back-pause.js |
| nameOk | 35249 | 1 | — | 0570-back-pause.js |
| textOk | 35250 | 1 | — | 0570-back-pause.js |
| defVarOk | 35251 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35252 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35255 | 2 | — | 0570-back-pause.js |
| backupValue | 35258 | 53 | — | 0570-back-pause.js |
| backupCheck | 35314 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35363 | 4 | — | 0570-back-pause.js |
| utf8Size | 35388 | 10 | — | 0570-back-pause.js |
| megabytes | 35398 | 1 | — | 0570-back-pause.js |
| groupedInt | 35399 | 1 | — | 0570-back-pause.js |
| backupOver | 35401 | 35 | — | 0570-back-pause.js |
| backupData | 35437 | 23 | — | 0570-back-pause.js |
| backupExport | 35460 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35497 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35511 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35529 | 13 | — | 0570-back-pause.js |
| backupArrived | 35543 | 7 | — | 0570-back-pause.js |
| backupSheet | 35551 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35581 | 12 | — | 0570-back-pause.js |
| backupApply | 35593 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35641 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35642 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35675 | 3 | — | 0580-boot.js |
| activeSkin | 35678 | 1 | — | 0580-boot.js |
| skinFace | 35680 | 6 | — | 0580-boot.js |
| openSettingAt | 35687 | 8 | — | 0580-boot.js |
| openThemes | 35696 | 5 | — | 0580-boot.js |
| closeSkinTip | 35706 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35707 | 21 | skinTip | 0580-boot.js |
| tellBars | 35731 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35741 | 7 | — | 0580-boot.js |
| addKeyHint | 35749 | 4 | — | 0580-boot.js |
| syncKeyHints | 35753 | 6 | — | 0580-boot.js |
| fitKeyHints | 35761 | 13 | — | 0580-boot.js |
| applyTheme | 35775 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35806 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35830 | 20 | — | 0580-boot.js |
| chooseLanguage | 35853 | 5 | — | 0580-boot.js |
| langAutoLabel | 35859 | 5 | — | 0580-boot.js |
| langAutoNote | 35864 | 1 | — | 0580-boot.js |
| setLanguage | 35865 | 25 | — | 0580-boot.js |
| boot | 35914 | 28 | — | 0580-boot.js |
| startupMark | 35947 | 8 | — | 0580-boot.js |
| startEngine | 35955 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
