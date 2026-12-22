# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,997、ページの関数の一番上の関数 1,570、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22351 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30121 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29163 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23724 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22095 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5050 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27023 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25145 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15915 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33556 | 202 | settings | 0520-settings.js |
| openPlot | 13076 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21181 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24363 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31830 | 193 | tools | 0480-tools-1.js |
| openWhole | 8664 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18501 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20175 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19266 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16138 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20973 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30858 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28764 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25452 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31588 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16703 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15660 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10886 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15415 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13753 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20647 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11034 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27256 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10397 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25625 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7817 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25753 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29037 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11936 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35625 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5027 | 3 | 2 | commit, commitWork |
| stopping | 5027 | 3 | 2 | commit, commitWork |
| skinTip | 35690 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5027 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11398 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11936 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34372 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26468 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33885 | 3 | 1 | startEngine |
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
| oneItems | 8004 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8005 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8006 | 11 | — | 0120-giac-3.js |
| oneLines | 8017 | 14 | — | 0120-giac-3.js |
| edgeFade | 8033 | 6 | — | 0120-giac-3.js |
| fadeSel | 8043 | 1 | — | 0120-giac-3.js |
| fadesIn | 8044 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8057 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8066 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8092 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8143 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8144 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8152 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8186 | 89 | — | 0120-giac-3.js |
| functionOfX | 8278 | 8 | — | 0120-giac-3.js |
| outerParens | 8287 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8306 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8365 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8375 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8385 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8398 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8402 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8414 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8425 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8428 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8448 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8454 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8455 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8462 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8489 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8509 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8622 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8664 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8853 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8918 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8950 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8970 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10082 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10094 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10117 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10120 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10124 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10141 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10142 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10154 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10165 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10227 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10266 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10381 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10423 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10430 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10431 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10444 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10445 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10446 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10452 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10478 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10486 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10552 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10594 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10603 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10612 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10621 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10631 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10645 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10661 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10666 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10678 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10679 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10680 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10682 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10685 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10689 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10692 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10703 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10704 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10721 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10736 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10737 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10739 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10777 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10793 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10813 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10814 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10825 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10838 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10872 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10886 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11026 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11035 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11053 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11062 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11083 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11089 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11110 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11116 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11126 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11141 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11173 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11178 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11217 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11239 | 17 | — | 0150-a-line-of-the.js |
| panel | 11258 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11303 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11370 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11378 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11399 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11404 | 14 | — | 0160-examples.js |
| runStarter | 11418 | 6 | nextOpts | 0160-examples.js |
| useExample | 11566 | 5 | — | 0160-examples.js |
| openExamples | 11571 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11605 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11640 | 7 | — | 0170-catalogs.js |
| catName | 11684 | 1 | — | 0170-catalogs.js |
| openCatalog | 11803 | 73 | — | 0170-catalogs.js |
| catalogRow | 11876 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11909 | 11 | — | 0170-catalogs.js |
| useItem | 11920 | 5 | — | 0170-catalogs.js |
| unitText | 11962 | 5 | — | 0170-catalogs.js |
| loadSugData | 11967 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11974 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12002 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12018 | 15 | — | 0170-catalogs.js |
| unitsIn | 12035 | 14 | — | 0170-catalogs.js |
| unitNote | 12049 | 1 | — | 0170-catalogs.js |
| conversionChips | 12051 | 13 | — | 0170-catalogs.js |
| nameChips | 12066 | 40 | — | 0170-catalogs.js |
| unitCategory | 12107 | 4 | — | 0170-catalogs.js |
| showSuggest | 12111 | 11 | — | 0170-catalogs.js |
| applySuggest | 12123 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12144 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12184 | 62 | — | 0170-catalogs.js |
| argContext | 12251 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12269 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12304 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12332 | 1 | — | 0180-plot.js |
| topParts | 12334 | 12 | — | 0180-plot.js |
| topEquals | 12347 | 9 | — | 0180-plot.js |
| lineItems | 12359 | 28 | — | 0180-plot.js |
| equal2dKey | 12391 | 1 | — | 0180-plot.js |
| equal2dFor | 12392 | 9 | — | 0180-plot.js |
| plotItems | 12401 | 7 | — | 0180-plot.js |
| itemDefines | 12411 | 1 | — | 0180-plot.js |
| boxKind | 12425 | 1 | — | 0180-plot.js |
| tRange | 12427 | 1 | — | 0180-plot.js |
| sampleCurve | 12429 | 27 | — | 0180-plot.js |
| marchCells | 12458 | 48 | — | 0180-plot.js |
| gridAxis | 12506 | 1 | — | 0180-plot.js |
| computeImplicit | 12508 | 50 | — | 0180-plot.js |
| implicitWindow | 12559 | 8 | — | 0180-plot.js |
| shownExpr | 12570 | 1 | — | 0180-plot.js |
| setItems | 12571 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12611 | 1 | — | 0190-sliders.js |
| sliderLetters | 12613 | 13 | — | 0190-sliders.js |
| withSliders | 12627 | 4 | — | 0190-sliders.js |
| sliderOf | 12634 | 9 | — | 0190-sliders.js |
| sliderSet | 12643 | 5 | — | 0190-sliders.js |
| sliderNum | 12649 | 5 | — | 0190-sliders.js |
| sliderValues | 12654 | 5 | — | 0190-sliders.js |
| sliderShown | 12659 | 1 | — | 0190-sliders.js |
| sliderBox | 12662 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12788 | 22 | — | 0190-sliders.js |
| sliderGif | 12812 | 39 | — | 0190-sliders.js |
| frameWithBand | 12852 | 12 | — | 0190-sliders.js |
| closedCurve | 12866 | 6 | — | 0190-sliders.js |
| selfCrossings | 12878 | 35 | — | 0190-sliders.js |
| crossesItself | 12913 | 38 | — | 0190-sliders.js |
| overlapShare | 12954 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12990 | 1 | — | 0190-sliders.js |
| curveValue | 12991 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13005 | 23 | — | 0190-sliders.js |
| computeCurves | 13028 | 9 | — | 0190-sliders.js |
| curvesBox | 13038 | 8 | — | 0190-sliders.js |
| drawCurves | 13046 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13066 | 10 | — | 0190-sliders.js |
| openPlot | 13076 | 197 | — | 0190-sliders.js |
| openPlotWith | 13281 | 30 | — | 0190-sliders.js |
| askEngine | 13317 | 4 | — | 0190-sliders.js |
| numValue | 13325 | 4 | — | 0190-sliders.js |
| exactText | 13330 | 4 | — | 0190-sliders.js |
| applyPending | 13335 | 45 | — | 0190-sliders.js |
| compute | 13380 | 92 | — | 0190-sliders.js |
| autoView | 13472 | 50 | — | 0190-sliders.js |
| ctlRoom | 13523 | 4 | — | 0190-sliders.js |
| withoutRoom | 13528 | 5 | — | 0190-sliders.js |
| gifRoom | 13534 | 5 | — | 0190-sliders.js |
| niceStep | 13539 | 6 | — | 0190-sliders.js |
| engineNum | 13546 | 3 | — | 0190-sliders.js |
| fmt | 13550 | 7 | — | 0190-sliders.js |
| gridValues | 13559 | 8 | — | 0190-sliders.js |
| viewOk | 13568 | 4 | — | 0190-sliders.js |
| draw | 13572 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13683 | 27 | — | 0190-sliders.js |
| shortValue | 13712 | 10 | — | 0190-sliders.js |
| zoom | 13722 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13753 | 134 | — | 0190-sliders.js |
| showPoint | 13887 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13913 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13962 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13963 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13968 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13984 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13988 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13989 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14004 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14031 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14041 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14062 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14121 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14130 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14141 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14152 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14163 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14187 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14200 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14221 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14228 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14235 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14254 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14274 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14287 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14314 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14316 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14321 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14334 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14342 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14344 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14363 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14386 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14392 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14399 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14418 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14444 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14456 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14469 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14476 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14477 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14479 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14480 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14486 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14503 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14530 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14598 | 56 | — | 0230-area.js |
| syncAreaBox | 14655 | 8 | — | 0230-area.js |
| setAreaOpen | 14665 | 11 | — | 0230-area.js |
| revToggled | 14678 | 11 | — | 0230-area.js |
| revFailed | 14697 | 6 | — | 0230-area.js |
| revLit | 14703 | 1 | — | 0230-area.js |
| revTo3d | 14704 | 25 | — | 0230-area.js |
| revHint | 14731 | 13 | — | 0230-area.js |
| revReady | 14746 | 7 | — | 0230-area.js |
| buildShapes | 14757 | 27 | — | 0230-area.js |
| buildShapes2d | 14784 | 1 | — | 0230-area.js |
| drawShape2d | 14787 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14798 | 19 | — | 0230-area.js |
| areaG | 14817 | 1 | — | 0230-area.js |
| areaTyped | 14821 | 1 | — | 0230-area.js |
| areaPairChanged | 14822 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14889 | 16 | — | 0230-area.js |
| findCrossings | 14907 | 32 | — | 0230-area.js |
| niceNumber | 14941 | 14 | — | 0230-area.js |
| short | 14955 | 1 | — | 0230-area.js |
| numberPart | 14957 | 4 | — | 0230-area.js |
| splitRoots | 14962 | 8 | — | 0230-area.js |
| computeArea | 14973 | 10 | — | 0230-area.js |
| areaKey | 14984 | 4 | — | 0230-area.js |
| showAreaMode | 14988 | 7 | — | 0230-area.js |
| setAreaMode | 14995 | 11 | — | 0230-area.js |
| revealArea | 15007 | 9 | — | 0230-area.js |
| computeAreaOnly | 15017 | 72 | — | 0230-area.js |
| numberPartVec | 15089 | 1 | — | 0230-area.js |
| seriesY | 15092 | 11 | — | 0230-area.js |
| drawArea | 15103 | 88 | — | 0230-area.js |
| fmtK | 15192 | 5 | — | 0230-area.js |
| revState | 15198 | 4 | — | 0230-area.js |
| revUndoable | 15202 | 12 | — | 0230-area.js |
| revRestore | 15214 | 7 | — | 0230-area.js |
| revOpen | 15222 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15241 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15242 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15244 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15249 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15259 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15262 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15275 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15309 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15316 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15324 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15344 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15354 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15358 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15413 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15415 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15553 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15580 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15660 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15804 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15836 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15849 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15865 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15866 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15868 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15880 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15893 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15900 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15904 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15915 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16121 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16138 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16304 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16322 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16325 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16349 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16369 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16376 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16401 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16414 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16480 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16594 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16629 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16642 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16672 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16694 | 1 | — | 0260-volume.js |
| shapeTo3d | 16696 | 7 | — | 0260-volume.js |
| buildVolume3d | 16703 | 143 | — | 0260-volume.js |
| volumeAuto | 16848 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16860 | 6 | — | 0260-volume.js |
| drawSphere | 16868 | 25 | — | 0260-volume.js |
| clearVolume | 16894 | 8 | — | 0260-volume.js |
| setVolumeShade | 16904 | 15 | — | 0260-volume.js |
| solidNow | 16927 | 7 | — | 0260-volume.js |
| showSolidValues | 16934 | 17 | — | 0260-volume.js |
| solidRefresh | 16952 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16957 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16964 | 30 | — | 0260-volume.js |
| volumeSetup | 16995 | 10 | — | 0260-volume.js |
| realRegion | 17015 | 9 | — | 0260-volume.js |
| findRealRegion | 17024 | 58 | — | 0260-volume.js |
| signChanges | 17083 | 9 | — | 0260-volume.js |
| polar | 17092 | 1 | — | 0260-volume.js |
| regionExpr | 17095 | 6 | — | 0260-volume.js |
| regionNumeric | 17103 | 10 | — | 0260-volume.js |
| regionDigits | 17114 | 1 | — | 0260-volume.js |
| regionExact | 17120 | 1 | — | 0260-volume.js |
| regionIntegral | 17123 | 9 | — | 0260-volume.js |
| aboutValue | 17133 | 1 | — | 0260-volume.js |
| computeVolume | 17136 | 32 | — | 0260-volume.js |
| encOffer | 17171 | 9 | — | 0260-volume.js |
| computeSurface | 17182 | 64 | — | 0260-volume.js |
| encD | 17269 | 1 | — | 0260-volume.js |
| encGrid | 17271 | 5 | — | 0260-volume.js |
| encParts | 17277 | 22 | — | 0260-volume.js |
| encEdge | 17301 | 14 | — | 0260-volume.js |
| nearSimples | 17316 | 12 | — | 0260-volume.js |
| nearSimple | 17328 | 1 | — | 0260-volume.js |
| shiftSq | 17330 | 1 | — | 0260-volume.js |
| encValues | 17332 | 1 | — | 0260-volume.js |
| encRound | 17334 | 39 | — | 0260-volume.js |
| encRect | 17375 | 33 | — | 0260-volume.js |
| encSum | 17410 | 28 | — | 0260-volume.js |
| encNumeric | 17440 | 6 | — | 0260-volume.js |
| encText | 17447 | 12 | — | 0260-volume.js |
| encExpr | 17461 | 13 | — | 0260-volume.js |
| encIntegral | 17476 | 20 | — | 0260-volume.js |
| encRegion | 17499 | 34 | — | 0260-volume.js |
| computeEnclosed | 17534 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17624 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17625 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17639 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17656 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17658 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17757 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17829 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17846 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17846 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17848 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17855 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17870 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17878 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17884 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17918 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17928 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17940 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18024 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18030 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18048 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18121 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18123 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18132 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18157 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18188 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18254 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18274 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18287 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18298 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18299 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18305 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18355 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18356 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18362 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18386 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18395 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18426 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18433 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18436 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18443 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18461 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18465 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18488 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18495 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18500 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18501 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18684 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18697 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18747 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18755 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18771 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18805 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18823 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18824 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18831 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18837 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18849 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18854 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18869 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18888 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18909 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18959 | 10 | — | 0290-3d-plot-1.js |
| labText | 18970 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18973 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18974 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18985 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19000 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19005 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19024 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19039 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19068 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19070 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19072 | 1 | — | 0290-3d-plot-1.js |
| digits | 19074 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19084 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19088 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19095 | 29 | — | 0290-3d-plot-1.js |
| digText | 19125 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19134 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19136 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19138 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19142 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19154 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19234 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19243 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19259 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19266 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19435 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19462 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19491 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19512 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19524 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19537 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19550 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19610 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19613 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19642 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19720 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19751 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19793 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19839 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19846 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19852 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19861 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19866 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19872 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19873 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19874 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19878 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19879 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19880 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19888 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19940 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19964 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20021 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20051 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20082 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20106 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20113 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20168 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20175 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20386 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20405 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20448 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20451 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20452 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20454 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20458 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20464 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20579 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20627 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20647 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20782 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20795 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20852 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20973 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21138 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21181 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21381 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21402 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21404 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21415 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21434 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21465 | 1 | — | 0310-3d-plot-3.js |
| pp | 21467 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21470 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21477 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21487 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21494 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21532 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21572 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21580 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21587 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21617 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21619 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21626 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21643 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21657 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21732 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21847 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21917 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21946 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21999 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22024 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22083 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22095 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22347 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22351 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23134 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23147 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23168 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23199 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23419 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23420 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23422 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23431 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23432 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23434 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23437 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23438 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23444 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23455 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23456 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23469 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23502 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23514 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23534 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23557 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23581 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23602 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23617 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23637 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23662 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23672 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23695 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23724 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24248 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24254 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24256 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24275 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24333 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24337 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24343 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24351 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24363 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24565 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24568 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24571 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24572 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24573 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24599 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24606 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24618 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24627 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24647 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24670 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24676 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24680 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24699 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24737 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24781 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24815 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24817 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24818 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24824 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24826 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24838 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24851 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24863 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24874 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24893 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24906 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24928 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24935 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24947 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24952 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24997 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25025 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25040 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25077 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25145 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25356 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25381 | 14 | — | 0380-user-definitions.js |
| noteNames | 25396 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25412 | 26 | — | 0380-user-definitions.js |
| renameDef | 25442 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25451 | 1 | — | 0380-user-definitions.js |
| openDefs | 25452 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25599 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25607 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25626 | 9 | — | 0390-exchange-rates.js |
| openRates | 25635 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25669 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25679 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25680 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25689 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25700 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25710 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25754 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25775 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25787 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25800 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25813 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25814 | 28 | — | 0400-history-search-selection.js |
| selKey | 25847 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25848 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25872 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25897 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25905 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25933 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25941 | 12 | — | 0400-history-search-selection.js |
| selMore | 25953 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26026 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26031 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26043 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26044 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26060 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26069 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26094 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26119 | 12 | — | 0410-memory-keys.js |
| showMemory | 26131 | 6 | — | 0410-memory-keys.js |
| memOp | 26143 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26160 | 3 | — | 0410-memory-keys.js |
| memAdd | 26163 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26213 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26230 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26240 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26246 | 5 | — | 0420-what-is-new.js |
| closeNews | 26253 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26254 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26299 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26322 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26323 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26326 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26337 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26339 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26368 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26378 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26383 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26392 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26442 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26444 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26460 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26469 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26478 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26496 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26518 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26536 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26545 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26562 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26565 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26571 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26580 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26590 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26601 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26624 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26645 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26646 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26660 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26672 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26687 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26791 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26798 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26826 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26832 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26841 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26848 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26857 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26862 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26867 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26868 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26869 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26878 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26883 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26894 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26901 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26925 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26928 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26945 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26976 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26983 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26986 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26989 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26993 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27004 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27023 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27241 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27259 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27261 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27269 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27272 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27281 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27288 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27295 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27323 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27324 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27328 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27340 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27354 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27416 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27449 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27538 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27551 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27584 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27647 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27649 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27685 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27692 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27694 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27695 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27697 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27697 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27698 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27700 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27702 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27703 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27706 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27710 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27710 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27712 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27713 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27714 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27716 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27718 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27731 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27740 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27745 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27806 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27816 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27826 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27929 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28004 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28054 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28127 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28167 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28172 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28178 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28236 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28245 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28273 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28319 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28334 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28338 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28344 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28350 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28396 | 1 | — | 0450-conversion.js |
| fuelFrom | 28397 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28400 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28419 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28421 | 5 | — | 0460-statistics-1.js |
| statNum | 28427 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28442 | 5 | — | 0460-statistics-1.js |
| statVal | 28451 | 4 | — | 0460-statistics-1.js |
| statPlain | 28463 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28474 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28486 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28498 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28511 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28518 | 4 | — | 0460-statistics-1.js |
| statMedian | 28528 | 1 | — | 0460-statistics-1.js |
| statSum | 28532 | 5 | — | 0460-statistics-1.js |
| statOne | 28538 | 17 | — | 0460-statistics-1.js |
| allSame | 28558 | 1 | — | 0460-statistics-1.js |
| statLine | 28561 | 17 | — | 0460-statistics-1.js |
| statR2 | 28580 | 10 | — | 0460-statistics-1.js |
| statModels | 28591 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28710 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28720 | 14 | — | 0460-statistics-1.js |
| slipKey | 28762 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28764 | 155 | — | 0460-statistics-1.js |
| importDecode | 28934 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28951 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28972 | 7 | — | 0460-statistics-1.js |
| importParse | 28980 | 33 | — | 0460-statistics-1.js |
| importFailText | 29013 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29024 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29039 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29114 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29138 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29144 | 2 | — | 0460-statistics-1.js |
| noteWord | 29147 | 1 | — | 0460-statistics-1.js |
| noteUses | 29149 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29163 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29826 | 9 | — | 0460-statistics-1.js |
| DISTS | 29836 | 7 | — | 0460-statistics-1.js |
| distCheck | 29845 | 7 | — | 0460-statistics-1.js |
| distPdf | 29853 | 14 | — | 0460-statistics-1.js |
| distMoments | 29888 | 7 | — | 0470-statistics-2.js |
| distRange | 29895 | 8 | — | 0470-statistics-2.js |
| distExpr | 29909 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29926 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29969 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29997 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30013 | 8 | — | 0470-statistics-2.js |
| tickNum | 30021 | 1 | — | 0470-statistics-2.js |
| binStep | 30025 | 10 | — | 0470-statistics-2.js |
| statPoly | 30036 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30057 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30059 | 1 | — | 0470-statistics-2.js |
| statsNow | 30065 | 1 | — | 0470-statistics-2.js |
| statsWith | 30072 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30084 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30107 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30121 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30858 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31223 | 1 | — | 0480-tools-1.js |
| toolMatches | 31224 | 6 | — | 0480-tools-1.js |
| toolTexts | 31235 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31248 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31257 | 4 | — | 0480-tools-1.js |
| toolMoment | 31266 | 1 | — | 0480-tools-1.js |
| toolCopy | 31267 | 1 | — | 0480-tools-1.js |
| toolKeep | 31268 | 1 | — | 0480-tools-1.js |
| toolMemo | 31270 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31271 | 1 | — | 0480-tools-1.js |
| itApi | 31272 | 8 | — | 0480-tools-1.js |
| loadCAD | 31281 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31287 | 4 | — | 0480-tools-1.js |
| cadApi | 31291 | 12 | — | 0480-tools-1.js |
| openCAD | 31303 | 4 | — | 0480-tools-1.js |
| pickCad | 31309 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31334 | 8 | — | 0480-tools-1.js |
| cadArrived | 31342 | 26 | — | 0480-tools-1.js |
| loadAR | 31369 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31372 | 4 | — | 0480-tools-1.js |
| arApi | 31378 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31385 | 3 | — | 0480-tools-1.js |
| loadTech | 31391 | 4 | — | 0480-tools-1.js |
| jsonOf | 31395 | 1 | — | 0480-tools-1.js |
| techApi | 31396 | 23 | — | 0480-tools-1.js |
| openTech | 31419 | 3 | — | 0480-tools-1.js |
| addToolLine | 31424 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31437 | 1 | — | 0480-tools-1.js |
| itKindOf | 31442 | 15 | — | 0480-tools-1.js |
| itWork | 31457 | 4 | — | 0480-tools-1.js |
| itPreview | 31462 | 8 | — | 0480-tools-1.js |
| itCommit | 31471 | 8 | — | 0480-tools-1.js |
| updateItBand | 31482 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31498 | 3 | — | 0480-tools-1.js |
| useTool | 31501 | 11 | — | 0480-tools-1.js |
| toolRow | 31512 | 5 | — | 0480-tools-1.js |
| openTools | 31517 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31560 | 2 | — | 0480-tools-1.js |
| PV | 31563 | 23 | — | 0480-tools-1.js |
| PHYS | 31588 | 144 | — | 0480-tools-1.js |
| sigDigits | 31733 | 8 | — | 0480-tools-1.js |
| sigRound | 31743 | 13 | — | 0480-tools-1.js |
| unitShow | 31757 | 1 | — | 0480-tools-1.js |
| supNum | 31758 | 1 | — | 0480-tools-1.js |
| unitDim | 31761 | 8 | — | 0480-tools-1.js |
| physValue | 31771 | 11 | — | 0480-tools-1.js |
| physParse | 31783 | 6 | — | 0480-tools-1.js |
| physSolve | 31790 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31830 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32031 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32032 | 1 | — | 0480-tools-1.js |
| prRng | 32035 | 5 | — | 0480-tools-1.js |
| prGcd | 32040 | 1 | — | 0480-tools-1.js |
| prQ | 32041 | 1 | — | 0480-tools-1.js |
| prQtext | 32042 | 1 | — | 0480-tools-1.js |
| prPoly | 32045 | 9 | — | 0480-tools-1.js |
| prMake | 32055 | 75 | — | 0480-tools-1.js |
| prSteps | 32131 | 1 | — | 0480-tools-1.js |
| prAsk | 32132 | 6 | — | 0480-tools-1.js |
| prAnswer | 32139 | 8 | — | 0480-tools-1.js |
| prParts | 32148 | 7 | — | 0480-tools-1.js |
| prJudge | 32156 | 23 | — | 0480-tools-1.js |
| prHint | 32180 | 11 | — | 0480-tools-1.js |
| prRedo | 32191 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32192 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32193 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32197 | 2 | — | 0480-tools-1.js |
| prIsIT | 32199 | 1 | — | 0480-tools-1.js |
| prSub | 32200 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32201 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32202 | 76 | — | 0480-tools-1.js |
| prAskIT | 32278 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32304 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32316 | 18 | — | 0480-tools-1.js |
| prHintIT | 32335 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32363 | 32 | — | 0480-tools-1.js |
| itGoName | 32511 | 6 | — | 0490-tools-2.js |
| itGo | 32517 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32522 | 23 | — | 0490-tools-2.js |
| openITIndex | 32545 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32559 | 13 | — | 0490-tools-2.js |
| prPrint | 32572 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32582 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32692 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32776 | 1 | — | 0490-tools-2.js |
| cardOf | 32785 | 1 | — | 0490-tools-2.js |
| levelName | 32786 | 1 | — | 0490-tools-2.js |
| openLearn | 32787 | 30 | — | 0490-tools-2.js |
| cardGraph | 32818 | 34 | — | 0490-tools-2.js |
| cardExample | 32855 | 18 | — | 0490-tools-2.js |
| cardSection | 32873 | 1 | — | 0490-tools-2.js |
| symLearned | 32890 | 1 | — | 0490-tools-2.js |
| symDictInto | 32891 | 26 | — | 0490-tools-2.js |
| symExample | 32919 | 5 | — | 0490-tools-2.js |
| symSlider | 32925 | 25 | — | 0490-tools-2.js |
| openSymCard | 32951 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32978 | 33 | — | 0490-tools-2.js |
| openCard | 33012 | 34 | — | 0490-tools-2.js |
| autoArgs | 33047 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33057 | 27 | — | 0490-tools-2.js |
| keyWhere | 33088 | 8 | — | 0490-tools-2.js |
| howShown | 33096 | 1 | — | 0490-tools-2.js |
| howGo | 33097 | 1 | — | 0490-tools-2.js |
| howRow | 33098 | 9 | — | 0490-tools-2.js |
| cardForLine | 33108 | 24 | — | 0490-tools-2.js |
| cardKeys | 33133 | 1 | — | 0490-tools-2.js |
| cardHow | 33138 | 7 | — | 0490-tools-2.js |
| lsE | 33146 | 1 | — | 0490-tools-2.js |
| lsS | 33147 | 1 | — | 0490-tools-2.js |
| lessonFill | 33158 | 10 | — | 0490-tools-2.js |
| prHow | 33169 | 1 | — | 0490-tools-2.js |
| unitSheet | 33172 | 10 | — | 0490-tools-2.js |
| newestLine | 33185 | 1 | — | 0490-tools-2.js |
| openToolId | 33186 | 1 | — | 0490-tools-2.js |
| open3dTry | 33187 | 7 | — | 0490-tools-2.js |
| needLine | 33194 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33195 | 36 | — | 0490-tools-2.js |
| openAppCard | 33231 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33250 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33255 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33263 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33275 | 8 | — | 0500-lists.js |
| openLists | 33283 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33293 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33352 | 2 | — | 0510-result-actions.js |
| copyActs | 33354 | 1 | — | 0510-result-actions.js |
| valueSheet | 33355 | 6 | — | 0510-result-actions.js |
| resultSheet | 33363 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33377 | 7 | — | 0510-result-actions.js |
| keepResult | 33389 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33556 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33758 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33794 | 10 | — | 0520-settings.js |
| fitBar | 33810 | 8 | — | 0520-settings.js |
| fitEntry | 33828 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33844 | 10 | — | 0520-settings.js |
| precisionSheet | 33855 | 14 | — | 0520-settings.js |
| cycle | 33869 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33895 | 5 | — | 0530-about.js |
| shareApp | 33901 | 6 | — | 0530-about.js |
| sendFeedback | 33909 | 9 | — | 0530-about.js |
| openAbout | 33918 | 51 | — | 0530-about.js |
| loadLicenses | 33970 | 10 | — | 0530-about.js |
| openLicenses | 33980 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34010 | 1 | — | 0540-pro.js |
| proPrompt | 34016 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34053 | 5 | — | 0540-pro.js |
| openTerms | 34061 | 1 | — | 0540-pro.js |
| cautionLine | 34067 | 4 | — | 0540-pro.js |
| joinSentences | 34072 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34077 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34089 | 1 | — | 0540-pro.js |
| PRO_LINE | 34091 | 24 | — | 0540-pro.js |
| PRO_INFO | 34116 | 32 | — | 0540-pro.js |
| proFeatures | 34152 | 7 | — | 0540-pro.js |
| proIco | 34182 | 6 | — | 0540-pro.js |
| freeFeatures | 34189 | 6 | — | 0540-pro.js |
| openPro | 34195 | 7 | — | 0540-pro.js |
| proStrip | 34206 | 18 | — | 0540-pro.js |
| fillPro | 34224 | 78 | — | 0540-pro.js |
| buyPro | 34302 | 4 | — | 0540-pro.js |
| restorePro | 34306 | 5 | — | 0540-pro.js |
| proChanged | 34312 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34328 | 30 | — | 0550-export.js |
| plainNumber | 34363 | 4 | — | 0550-export.js |
| clearHistImport | 34375 | 4 | histImport | 0550-export.js |
| importHistory | 34379 | 6 | histImport | 0550-export.js |
| csvContext | 34400 | 6 | — | 0550-export.js |
| readContext | 34406 | 13 | — | 0550-export.js |
| mapSnapshot | 34419 | 1 | — | 0550-export.js |
| fitFormOk | 34424 | 1 | — | 0550-export.js |
| histArith | 34430 | 28 | — | 0550-export.js |
| histValueOk | 34458 | 1 | — | 0550-export.js |
| histDec | 34466 | 1 | — | 0550-export.js |
| histKindCell | 34474 | 1 | — | 0550-export.js |
| histValueCell | 34481 | 1 | — | 0550-export.js |
| histSolFits | 34484 | 9 | — | 0550-export.js |
| histValueFits | 34496 | 21 | — | 0550-export.js |
| histToolFromFile | 34521 | 15 | — | 0550-export.js |
| histKeyExpr | 34537 | 1 | — | 0550-export.js |
| histFromComma | 34539 | 7 | — | 0550-export.js |
| histFromFile | 34550 | 6 | — | 0550-export.js |
| histExprFromFile | 34559 | 4 | — | 0550-export.js |
| histMinute | 34565 | 1 | — | 0550-export.js |
| histFileSame | 34578 | 23 | — | 0550-export.js |
| histAnswerKey | 34604 | 6 | — | 0550-export.js |
| histSameLine | 34613 | 2 | — | 0550-export.js |
| renumberRead | 34619 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34634 | 6 | — | 0550-export.js |
| parseHistoryFile | 34641 | 91 | — | 0550-export.js |
| histCsvKey | 34757 | 1 | — | 0550-export.js |
| readHistoryFile | 34766 | 85 | histPinned | 0550-export.js |
| historyFileText | 34855 | 1 | — | 0550-export.js |
| exportHistory | 34858 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34889 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34894 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34902 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34912 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34918 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34927 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34945 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34975 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34998 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35005 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35040 | 7 | — | 0570-back-pause.js |
| resetKeys | 35051 | 5 | — | 0570-back-pause.js |
| resetSheet | 35056 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35081 | 12 | — | 0570-back-pause.js |
| undoReady | 35095 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35099 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35101 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35104 | 7 | — | 0570-back-pause.js |
| resetAll | 35111 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35141 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35147 | 10 | — | 0570-back-pause.js |
| resetUndo | 35157 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35217 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35226 | 4 | — | 0570-back-pause.js |
| plainObj | 35230 | 1 | — | 0570-back-pause.js |
| keptInner | 35232 | 1 | — | 0570-back-pause.js |
| nameOk | 35234 | 1 | — | 0570-back-pause.js |
| textOk | 35235 | 1 | — | 0570-back-pause.js |
| defVarOk | 35236 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35237 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35240 | 2 | — | 0570-back-pause.js |
| backupValue | 35243 | 53 | — | 0570-back-pause.js |
| backupCheck | 35299 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35348 | 4 | — | 0570-back-pause.js |
| utf8Size | 35373 | 10 | — | 0570-back-pause.js |
| megabytes | 35383 | 1 | — | 0570-back-pause.js |
| groupedInt | 35384 | 1 | — | 0570-back-pause.js |
| backupOver | 35386 | 35 | — | 0570-back-pause.js |
| backupData | 35422 | 23 | — | 0570-back-pause.js |
| backupExport | 35445 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35482 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35496 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35514 | 13 | — | 0570-back-pause.js |
| backupArrived | 35528 | 7 | — | 0570-back-pause.js |
| backupSheet | 35536 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35566 | 12 | — | 0570-back-pause.js |
| backupApply | 35578 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35626 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35627 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35660 | 3 | — | 0580-boot.js |
| activeSkin | 35663 | 1 | — | 0580-boot.js |
| skinFace | 35665 | 6 | — | 0580-boot.js |
| openSettingAt | 35672 | 8 | — | 0580-boot.js |
| openThemes | 35681 | 5 | — | 0580-boot.js |
| closeSkinTip | 35691 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35692 | 21 | skinTip | 0580-boot.js |
| tellBars | 35716 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35726 | 7 | — | 0580-boot.js |
| addKeyHint | 35734 | 4 | — | 0580-boot.js |
| syncKeyHints | 35738 | 6 | — | 0580-boot.js |
| fitKeyHints | 35746 | 13 | — | 0580-boot.js |
| applyTheme | 35760 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35791 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35815 | 20 | — | 0580-boot.js |
| chooseLanguage | 35838 | 5 | — | 0580-boot.js |
| langAutoLabel | 35844 | 5 | — | 0580-boot.js |
| langAutoNote | 35849 | 1 | — | 0580-boot.js |
| setLanguage | 35850 | 25 | — | 0580-boot.js |
| boot | 35899 | 28 | — | 0580-boot.js |
| startupMark | 35932 | 8 | — | 0580-boot.js |
| startEngine | 35940 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
