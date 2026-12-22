# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,026、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22387 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30152 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29194 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23760 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22131 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5050 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27057 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25181 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15954 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33585 | 202 | settings | 0520-settings.js |
| openPlot | 13123 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21217 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24399 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31861 | 191 | tools | 0480-tools-1.js |
| openWhole | 8663 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18540 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20211 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19302 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16177 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21009 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30889 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28795 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10943 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25488 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31619 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16742 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15699 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15454 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13800 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20683 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11105 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27287 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10396 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25661 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7817 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25789 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29068 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 46 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11983 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35654 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5027 | 3 | 2 | commit, commitWork |
| stopping | 5027 | 3 | 2 | commit, commitWork |
| skinTip | 35719 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5027 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11445 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11983 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34401 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26502 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33914 | 3 | 1 | startEngine |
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
| memValue | 10759 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10773 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10774 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10776 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10823 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10841 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10849 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10870 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10871 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10882 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10895 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10929 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10943 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11097 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11106 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11124 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11133 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11154 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11160 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11181 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11187 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11197 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11212 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11244 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11249 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11288 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11307 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11351 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11418 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11426 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11446 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11451 | 14 | — | 0160-examples.js |
| runStarter | 11465 | 6 | nextOpts | 0160-examples.js |
| useExample | 11613 | 5 | — | 0160-examples.js |
| openExamples | 11618 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11652 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11687 | 7 | — | 0170-catalogs.js |
| catName | 11731 | 1 | — | 0170-catalogs.js |
| openCatalog | 11850 | 73 | — | 0170-catalogs.js |
| catalogRow | 11923 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11956 | 11 | — | 0170-catalogs.js |
| useItem | 11967 | 5 | — | 0170-catalogs.js |
| unitText | 12009 | 5 | — | 0170-catalogs.js |
| loadSugData | 12014 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12021 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12049 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12065 | 15 | — | 0170-catalogs.js |
| unitsIn | 12082 | 14 | — | 0170-catalogs.js |
| unitNote | 12096 | 1 | — | 0170-catalogs.js |
| conversionChips | 12098 | 13 | — | 0170-catalogs.js |
| nameChips | 12113 | 40 | — | 0170-catalogs.js |
| unitCategory | 12154 | 4 | — | 0170-catalogs.js |
| showSuggest | 12158 | 11 | — | 0170-catalogs.js |
| applySuggest | 12170 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12191 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12231 | 62 | — | 0170-catalogs.js |
| argContext | 12298 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12316 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12351 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12379 | 1 | — | 0180-plot.js |
| topParts | 12381 | 12 | — | 0180-plot.js |
| topEquals | 12394 | 9 | — | 0180-plot.js |
| lineItems | 12406 | 28 | — | 0180-plot.js |
| equal2dKey | 12438 | 1 | — | 0180-plot.js |
| equal2dFor | 12439 | 9 | — | 0180-plot.js |
| plotItems | 12448 | 7 | — | 0180-plot.js |
| itemDefines | 12458 | 1 | — | 0180-plot.js |
| boxKind | 12472 | 1 | — | 0180-plot.js |
| tRange | 12474 | 1 | — | 0180-plot.js |
| sampleCurve | 12476 | 27 | — | 0180-plot.js |
| marchCells | 12505 | 48 | — | 0180-plot.js |
| gridAxis | 12553 | 1 | — | 0180-plot.js |
| computeImplicit | 12555 | 50 | — | 0180-plot.js |
| implicitWindow | 12606 | 8 | — | 0180-plot.js |
| shownExpr | 12617 | 1 | — | 0180-plot.js |
| setItems | 12618 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12658 | 1 | — | 0190-sliders.js |
| sliderLetters | 12660 | 13 | — | 0190-sliders.js |
| withSliders | 12674 | 4 | — | 0190-sliders.js |
| sliderOf | 12681 | 9 | — | 0190-sliders.js |
| sliderSet | 12690 | 5 | — | 0190-sliders.js |
| sliderNum | 12696 | 5 | — | 0190-sliders.js |
| sliderValues | 12701 | 5 | — | 0190-sliders.js |
| sliderShown | 12706 | 1 | — | 0190-sliders.js |
| sliderBox | 12709 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12835 | 22 | — | 0190-sliders.js |
| sliderGif | 12859 | 39 | — | 0190-sliders.js |
| frameWithBand | 12899 | 12 | — | 0190-sliders.js |
| closedCurve | 12913 | 6 | — | 0190-sliders.js |
| selfCrossings | 12925 | 35 | — | 0190-sliders.js |
| crossesItself | 12960 | 38 | — | 0190-sliders.js |
| overlapShare | 13001 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13037 | 1 | — | 0190-sliders.js |
| curveValue | 13038 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13052 | 23 | — | 0190-sliders.js |
| computeCurves | 13075 | 9 | — | 0190-sliders.js |
| curvesBox | 13085 | 8 | — | 0190-sliders.js |
| drawCurves | 13093 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13113 | 10 | — | 0190-sliders.js |
| openPlot | 13123 | 197 | — | 0190-sliders.js |
| openPlotWith | 13328 | 30 | — | 0190-sliders.js |
| askEngine | 13364 | 4 | — | 0190-sliders.js |
| numValue | 13372 | 4 | — | 0190-sliders.js |
| exactText | 13377 | 4 | — | 0190-sliders.js |
| applyPending | 13382 | 45 | — | 0190-sliders.js |
| compute | 13427 | 92 | — | 0190-sliders.js |
| autoView | 13519 | 50 | — | 0190-sliders.js |
| ctlRoom | 13570 | 4 | — | 0190-sliders.js |
| withoutRoom | 13575 | 5 | — | 0190-sliders.js |
| gifRoom | 13581 | 5 | — | 0190-sliders.js |
| niceStep | 13586 | 6 | — | 0190-sliders.js |
| engineNum | 13593 | 3 | — | 0190-sliders.js |
| fmt | 13597 | 7 | — | 0190-sliders.js |
| gridValues | 13606 | 8 | — | 0190-sliders.js |
| viewOk | 13615 | 4 | — | 0190-sliders.js |
| draw | 13619 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13730 | 27 | — | 0190-sliders.js |
| shortValue | 13759 | 10 | — | 0190-sliders.js |
| zoom | 13769 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13800 | 134 | — | 0190-sliders.js |
| showPoint | 13934 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13960 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14009 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14010 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14015 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14031 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14035 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14036 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14051 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14078 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14088 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14109 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14168 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14177 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14188 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14199 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14210 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14234 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14247 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14268 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14282 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14301 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14321 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14334 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14361 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14363 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14368 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14391 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14410 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14433 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14439 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14446 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14465 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14491 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14503 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14516 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14523 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14524 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14526 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14527 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14533 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14550 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14577 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14645 | 56 | — | 0230-area.js |
| syncAreaBox | 14702 | 8 | — | 0230-area.js |
| setAreaOpen | 14712 | 11 | — | 0230-area.js |
| revToggled | 14725 | 11 | — | 0230-area.js |
| revFailed | 14744 | 6 | — | 0230-area.js |
| revLit | 14750 | 1 | — | 0230-area.js |
| revTo3d | 14751 | 25 | — | 0230-area.js |
| revHint | 14778 | 5 | — | 0230-area.js |
| revReady | 14785 | 7 | — | 0230-area.js |
| buildShapes | 14796 | 27 | — | 0230-area.js |
| buildShapes2d | 14823 | 1 | — | 0230-area.js |
| drawShape2d | 14826 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14837 | 19 | — | 0230-area.js |
| areaG | 14856 | 1 | — | 0230-area.js |
| areaTyped | 14860 | 1 | — | 0230-area.js |
| areaPairChanged | 14861 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14928 | 16 | — | 0230-area.js |
| findCrossings | 14946 | 32 | — | 0230-area.js |
| niceNumber | 14980 | 14 | — | 0230-area.js |
| short | 14994 | 1 | — | 0230-area.js |
| numberPart | 14996 | 4 | — | 0230-area.js |
| splitRoots | 15001 | 8 | — | 0230-area.js |
| computeArea | 15012 | 10 | — | 0230-area.js |
| areaKey | 15023 | 4 | — | 0230-area.js |
| showAreaMode | 15027 | 7 | — | 0230-area.js |
| setAreaMode | 15034 | 11 | — | 0230-area.js |
| revealArea | 15046 | 9 | — | 0230-area.js |
| computeAreaOnly | 15056 | 72 | — | 0230-area.js |
| numberPartVec | 15128 | 1 | — | 0230-area.js |
| seriesY | 15131 | 11 | — | 0230-area.js |
| drawArea | 15142 | 88 | — | 0230-area.js |
| fmtK | 15231 | 5 | — | 0230-area.js |
| revState | 15237 | 4 | — | 0230-area.js |
| revUndoable | 15241 | 12 | — | 0230-area.js |
| revRestore | 15253 | 7 | — | 0230-area.js |
| revOpen | 15261 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15280 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15281 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15283 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15288 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15298 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15301 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15314 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15348 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15355 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15363 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15383 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15393 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15397 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15452 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15454 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15592 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15619 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15699 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15843 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15875 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15888 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15904 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15905 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15907 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15919 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15932 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15939 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15943 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15954 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16160 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16177 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16343 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16361 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16364 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16388 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16408 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16415 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16440 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16453 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16519 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16633 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16668 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16681 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16711 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16733 | 1 | — | 0260-volume.js |
| shapeTo3d | 16735 | 7 | — | 0260-volume.js |
| buildVolume3d | 16742 | 143 | — | 0260-volume.js |
| volumeAuto | 16887 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16899 | 6 | — | 0260-volume.js |
| drawSphere | 16907 | 25 | — | 0260-volume.js |
| clearVolume | 16933 | 8 | — | 0260-volume.js |
| setVolumeShade | 16943 | 15 | — | 0260-volume.js |
| solidNow | 16966 | 7 | — | 0260-volume.js |
| showSolidValues | 16973 | 17 | — | 0260-volume.js |
| solidRefresh | 16991 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16996 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17003 | 30 | — | 0260-volume.js |
| volumeSetup | 17034 | 10 | — | 0260-volume.js |
| realRegion | 17054 | 9 | — | 0260-volume.js |
| findRealRegion | 17063 | 58 | — | 0260-volume.js |
| signChanges | 17122 | 9 | — | 0260-volume.js |
| polar | 17131 | 1 | — | 0260-volume.js |
| regionExpr | 17134 | 6 | — | 0260-volume.js |
| regionNumeric | 17142 | 10 | — | 0260-volume.js |
| regionDigits | 17153 | 1 | — | 0260-volume.js |
| regionExact | 17159 | 1 | — | 0260-volume.js |
| regionIntegral | 17162 | 9 | — | 0260-volume.js |
| aboutValue | 17172 | 1 | — | 0260-volume.js |
| computeVolume | 17175 | 32 | — | 0260-volume.js |
| encOffer | 17210 | 9 | — | 0260-volume.js |
| computeSurface | 17221 | 64 | — | 0260-volume.js |
| encD | 17308 | 1 | — | 0260-volume.js |
| encGrid | 17310 | 5 | — | 0260-volume.js |
| encParts | 17316 | 22 | — | 0260-volume.js |
| encEdge | 17340 | 14 | — | 0260-volume.js |
| nearSimples | 17355 | 12 | — | 0260-volume.js |
| nearSimple | 17367 | 1 | — | 0260-volume.js |
| shiftSq | 17369 | 1 | — | 0260-volume.js |
| encValues | 17371 | 1 | — | 0260-volume.js |
| encRound | 17373 | 39 | — | 0260-volume.js |
| encRect | 17414 | 33 | — | 0260-volume.js |
| encSum | 17449 | 28 | — | 0260-volume.js |
| encNumeric | 17479 | 6 | — | 0260-volume.js |
| encText | 17486 | 12 | — | 0260-volume.js |
| encExpr | 17500 | 13 | — | 0260-volume.js |
| encIntegral | 17515 | 20 | — | 0260-volume.js |
| encRegion | 17538 | 34 | — | 0260-volume.js |
| computeEnclosed | 17573 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17663 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17664 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17678 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17695 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17697 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17796 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17868 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17885 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17885 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17887 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17894 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17909 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17917 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17923 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17957 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17967 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17979 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18063 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18069 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18087 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18160 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18162 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18171 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18196 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18227 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18293 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18313 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18326 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18337 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18338 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18344 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18394 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18395 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18401 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18425 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18434 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18465 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18472 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18475 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18482 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18500 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18504 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18527 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18534 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18539 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18540 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18720 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18733 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18783 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18791 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18807 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18841 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18859 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18860 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18867 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18873 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18885 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18890 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18905 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18924 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18945 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18995 | 10 | — | 0290-3d-plot-1.js |
| labText | 19006 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19009 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19010 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19021 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19036 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19041 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19060 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19075 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19104 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19106 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19108 | 1 | — | 0290-3d-plot-1.js |
| digits | 19110 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19120 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19124 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19131 | 29 | — | 0290-3d-plot-1.js |
| digText | 19161 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19170 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19172 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19174 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19178 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19190 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19270 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19279 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19295 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19302 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19471 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19498 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19527 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19548 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19560 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19573 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19586 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19646 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19649 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19678 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19756 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19787 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19829 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19875 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19882 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19888 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19897 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19902 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19908 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19909 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19910 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19914 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19915 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19916 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19924 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19976 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20000 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20057 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20087 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20118 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20142 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20149 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20204 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20211 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20422 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20441 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20484 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20487 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20488 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20490 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20494 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20500 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20615 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20663 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20683 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20818 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20831 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20888 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21009 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21174 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21217 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21417 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21438 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21440 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21451 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21470 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21501 | 1 | — | 0310-3d-plot-3.js |
| pp | 21503 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21506 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21513 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21523 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21530 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21568 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21608 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21616 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21623 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21653 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21655 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21662 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21679 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21693 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21768 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21883 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21953 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21982 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22035 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22060 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22119 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22131 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22383 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22387 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23170 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23183 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23204 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23235 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23455 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23456 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23458 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23467 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23468 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23470 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23473 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23474 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23480 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23491 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23492 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23505 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23538 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23550 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23570 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23593 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23617 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23638 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23653 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23673 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23698 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23708 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23731 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23760 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24284 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24290 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24292 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24311 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24369 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24373 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24379 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24387 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24399 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24601 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24604 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24607 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24608 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24609 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24635 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24642 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24654 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24663 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24683 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24706 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24712 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24716 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24735 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24773 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24817 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24851 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24853 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24854 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24860 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24862 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24874 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24887 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24899 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24910 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24929 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24942 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24964 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24971 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24983 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24988 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25033 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25061 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25076 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25113 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25181 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25392 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25417 | 14 | — | 0380-user-definitions.js |
| noteNames | 25432 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25448 | 26 | — | 0380-user-definitions.js |
| renameDef | 25478 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25487 | 1 | — | 0380-user-definitions.js |
| openDefs | 25488 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25635 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25643 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25662 | 9 | — | 0390-exchange-rates.js |
| openRates | 25671 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25705 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25715 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25716 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25725 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25736 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25746 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25790 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25810 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25821 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25834 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25847 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25848 | 28 | — | 0400-history-search-selection.js |
| selKey | 25881 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25882 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25906 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25931 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25939 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25967 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25975 | 12 | — | 0400-history-search-selection.js |
| selMore | 25987 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26060 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26065 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26077 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26078 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26094 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26103 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26128 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26153 | 12 | — | 0410-memory-keys.js |
| showMemory | 26165 | 6 | — | 0410-memory-keys.js |
| memOp | 26177 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26194 | 3 | — | 0410-memory-keys.js |
| memAdd | 26197 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26247 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26264 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26274 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26280 | 5 | — | 0420-what-is-new.js |
| closeNews | 26287 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26288 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26333 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26356 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26357 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26360 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26371 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26373 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26402 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26412 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26417 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26426 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26476 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26478 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26494 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26503 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26512 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26530 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26552 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26570 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26579 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26596 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26599 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26605 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26614 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26624 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26635 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26658 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26679 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26680 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26694 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26700 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26706 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26721 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26825 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26832 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26860 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26866 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26875 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26882 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26891 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26896 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26901 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26902 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26903 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26912 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26917 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26928 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26935 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26959 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26962 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26979 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27010 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27017 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27020 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27023 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27027 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27038 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27057 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27272 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27290 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27292 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27300 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27303 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27312 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27319 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27326 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27354 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27355 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27359 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27371 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27385 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27447 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27480 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27569 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27582 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27615 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27678 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27680 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27716 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27728 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27728 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27734 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27743 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27749 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27762 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27768 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27772 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27776 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27837 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27847 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27857 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27960 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28035 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28085 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28158 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28198 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28203 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28209 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28267 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28276 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28296 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28303 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28304 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28350 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28365 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28369 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28375 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28381 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28427 | 1 | — | 0450-conversion.js |
| fuelFrom | 28428 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28431 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28450 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28452 | 5 | — | 0460-statistics-1.js |
| statNum | 28458 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28473 | 5 | — | 0460-statistics-1.js |
| statVal | 28482 | 4 | — | 0460-statistics-1.js |
| statPlain | 28494 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28505 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28517 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28529 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28542 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28549 | 4 | — | 0460-statistics-1.js |
| statMedian | 28559 | 1 | — | 0460-statistics-1.js |
| statSum | 28563 | 5 | — | 0460-statistics-1.js |
| statOne | 28569 | 17 | — | 0460-statistics-1.js |
| allSame | 28589 | 1 | — | 0460-statistics-1.js |
| statLine | 28592 | 17 | — | 0460-statistics-1.js |
| statR2 | 28611 | 10 | — | 0460-statistics-1.js |
| statModels | 28622 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28741 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28751 | 14 | — | 0460-statistics-1.js |
| slipKey | 28793 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28795 | 155 | — | 0460-statistics-1.js |
| importDecode | 28965 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28982 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29003 | 7 | — | 0460-statistics-1.js |
| importParse | 29011 | 33 | — | 0460-statistics-1.js |
| importFailText | 29044 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29055 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29070 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29145 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29169 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29175 | 2 | — | 0460-statistics-1.js |
| noteWord | 29178 | 1 | — | 0460-statistics-1.js |
| noteUses | 29180 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29194 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29857 | 9 | — | 0460-statistics-1.js |
| DISTS | 29867 | 7 | — | 0460-statistics-1.js |
| distCheck | 29876 | 7 | — | 0460-statistics-1.js |
| distPdf | 29884 | 14 | — | 0460-statistics-1.js |
| distMoments | 29919 | 7 | — | 0470-statistics-2.js |
| distRange | 29926 | 8 | — | 0470-statistics-2.js |
| distExpr | 29940 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29957 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30000 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30028 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30044 | 8 | — | 0470-statistics-2.js |
| tickNum | 30052 | 1 | — | 0470-statistics-2.js |
| binStep | 30056 | 10 | — | 0470-statistics-2.js |
| statPoly | 30067 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30088 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30090 | 1 | — | 0470-statistics-2.js |
| statsNow | 30096 | 1 | — | 0470-statistics-2.js |
| statsWith | 30103 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30115 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30138 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30152 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30889 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31254 | 1 | — | 0480-tools-1.js |
| toolMatches | 31255 | 6 | — | 0480-tools-1.js |
| toolTexts | 31266 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31279 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31288 | 4 | — | 0480-tools-1.js |
| toolMoment | 31297 | 1 | — | 0480-tools-1.js |
| toolCopy | 31298 | 1 | — | 0480-tools-1.js |
| toolKeep | 31299 | 1 | — | 0480-tools-1.js |
| toolMemo | 31301 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31302 | 1 | — | 0480-tools-1.js |
| itApi | 31303 | 8 | — | 0480-tools-1.js |
| loadCAD | 31312 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31318 | 4 | — | 0480-tools-1.js |
| cadApi | 31322 | 12 | — | 0480-tools-1.js |
| openCAD | 31334 | 4 | — | 0480-tools-1.js |
| pickCad | 31340 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31365 | 8 | — | 0480-tools-1.js |
| cadArrived | 31373 | 26 | — | 0480-tools-1.js |
| loadAR | 31400 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31403 | 4 | — | 0480-tools-1.js |
| arApi | 31409 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31416 | 3 | — | 0480-tools-1.js |
| loadTech | 31422 | 4 | — | 0480-tools-1.js |
| jsonOf | 31426 | 1 | — | 0480-tools-1.js |
| techApi | 31427 | 23 | — | 0480-tools-1.js |
| openTech | 31450 | 3 | — | 0480-tools-1.js |
| addToolLine | 31455 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31468 | 1 | — | 0480-tools-1.js |
| itKindOf | 31473 | 15 | — | 0480-tools-1.js |
| itWork | 31488 | 4 | — | 0480-tools-1.js |
| itPreview | 31493 | 8 | — | 0480-tools-1.js |
| itCommit | 31502 | 8 | — | 0480-tools-1.js |
| updateItBand | 31513 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31529 | 3 | — | 0480-tools-1.js |
| useTool | 31532 | 11 | — | 0480-tools-1.js |
| toolRow | 31543 | 5 | — | 0480-tools-1.js |
| openTools | 31548 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31591 | 2 | — | 0480-tools-1.js |
| PV | 31594 | 23 | — | 0480-tools-1.js |
| PHYS | 31619 | 144 | — | 0480-tools-1.js |
| sigDigits | 31764 | 8 | — | 0480-tools-1.js |
| sigRound | 31774 | 13 | — | 0480-tools-1.js |
| unitShow | 31788 | 1 | — | 0480-tools-1.js |
| supNum | 31789 | 1 | — | 0480-tools-1.js |
| unitDim | 31792 | 8 | — | 0480-tools-1.js |
| physValue | 31802 | 11 | — | 0480-tools-1.js |
| physParse | 31814 | 6 | — | 0480-tools-1.js |
| physSolve | 31821 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31861 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32060 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32061 | 1 | — | 0480-tools-1.js |
| prRng | 32064 | 5 | — | 0480-tools-1.js |
| prGcd | 32069 | 1 | — | 0480-tools-1.js |
| prQ | 32070 | 1 | — | 0480-tools-1.js |
| prQtext | 32071 | 1 | — | 0480-tools-1.js |
| prPoly | 32074 | 9 | — | 0480-tools-1.js |
| prMake | 32084 | 75 | — | 0480-tools-1.js |
| prSteps | 32160 | 1 | — | 0480-tools-1.js |
| prAsk | 32161 | 6 | — | 0480-tools-1.js |
| prAnswer | 32168 | 8 | — | 0480-tools-1.js |
| prParts | 32177 | 7 | — | 0480-tools-1.js |
| prJudge | 32185 | 23 | — | 0480-tools-1.js |
| prHint | 32209 | 11 | — | 0480-tools-1.js |
| prRedo | 32220 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32221 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32222 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32226 | 2 | — | 0480-tools-1.js |
| prIsIT | 32228 | 1 | — | 0480-tools-1.js |
| prSub | 32229 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32230 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32231 | 76 | — | 0480-tools-1.js |
| prAskIT | 32307 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32333 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32345 | 18 | — | 0480-tools-1.js |
| prHintIT | 32364 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32392 | 32 | — | 0480-tools-1.js |
| itGoName | 32540 | 6 | — | 0490-tools-2.js |
| itGo | 32546 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32551 | 23 | — | 0490-tools-2.js |
| openITIndex | 32574 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32588 | 13 | — | 0490-tools-2.js |
| prPrint | 32601 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32611 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32721 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32805 | 1 | — | 0490-tools-2.js |
| cardOf | 32814 | 1 | — | 0490-tools-2.js |
| levelName | 32815 | 1 | — | 0490-tools-2.js |
| openLearn | 32816 | 30 | — | 0490-tools-2.js |
| cardGraph | 32847 | 34 | — | 0490-tools-2.js |
| cardExample | 32884 | 18 | — | 0490-tools-2.js |
| cardSection | 32902 | 1 | — | 0490-tools-2.js |
| symLearned | 32919 | 1 | — | 0490-tools-2.js |
| symDictInto | 32920 | 26 | — | 0490-tools-2.js |
| symExample | 32948 | 5 | — | 0490-tools-2.js |
| symSlider | 32954 | 25 | — | 0490-tools-2.js |
| openSymCard | 32980 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33007 | 33 | — | 0490-tools-2.js |
| openCard | 33041 | 34 | — | 0490-tools-2.js |
| autoArgs | 33076 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33086 | 27 | — | 0490-tools-2.js |
| keyWhere | 33117 | 8 | — | 0490-tools-2.js |
| howShown | 33125 | 1 | — | 0490-tools-2.js |
| howGo | 33126 | 1 | — | 0490-tools-2.js |
| howRow | 33127 | 9 | — | 0490-tools-2.js |
| cardForLine | 33137 | 24 | — | 0490-tools-2.js |
| cardKeys | 33162 | 1 | — | 0490-tools-2.js |
| cardHow | 33167 | 7 | — | 0490-tools-2.js |
| lsE | 33175 | 1 | — | 0490-tools-2.js |
| lsS | 33176 | 1 | — | 0490-tools-2.js |
| lessonFill | 33187 | 10 | — | 0490-tools-2.js |
| prHow | 33198 | 1 | — | 0490-tools-2.js |
| unitSheet | 33201 | 10 | — | 0490-tools-2.js |
| newestLine | 33214 | 1 | — | 0490-tools-2.js |
| openToolId | 33215 | 1 | — | 0490-tools-2.js |
| open3dTry | 33216 | 7 | — | 0490-tools-2.js |
| needLine | 33223 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33224 | 36 | — | 0490-tools-2.js |
| openAppCard | 33260 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33279 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33284 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33292 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33304 | 8 | — | 0500-lists.js |
| openLists | 33312 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33322 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33381 | 2 | — | 0510-result-actions.js |
| copyActs | 33383 | 1 | — | 0510-result-actions.js |
| valueSheet | 33384 | 6 | — | 0510-result-actions.js |
| resultSheet | 33392 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33406 | 7 | — | 0510-result-actions.js |
| keepResult | 33418 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33585 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33787 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33823 | 10 | — | 0520-settings.js |
| fitBar | 33839 | 8 | — | 0520-settings.js |
| fitEntry | 33857 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33873 | 10 | — | 0520-settings.js |
| precisionSheet | 33884 | 14 | — | 0520-settings.js |
| cycle | 33898 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33924 | 5 | — | 0530-about.js |
| shareApp | 33930 | 6 | — | 0530-about.js |
| sendFeedback | 33938 | 9 | — | 0530-about.js |
| openAbout | 33947 | 51 | — | 0530-about.js |
| loadLicenses | 33999 | 10 | — | 0530-about.js |
| openLicenses | 34009 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34039 | 1 | — | 0540-pro.js |
| proPrompt | 34045 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34082 | 5 | — | 0540-pro.js |
| openTerms | 34090 | 1 | — | 0540-pro.js |
| cautionLine | 34096 | 4 | — | 0540-pro.js |
| joinSentences | 34101 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34106 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34118 | 1 | — | 0540-pro.js |
| PRO_LINE | 34120 | 24 | — | 0540-pro.js |
| PRO_INFO | 34145 | 32 | — | 0540-pro.js |
| proFeatures | 34181 | 7 | — | 0540-pro.js |
| proIco | 34211 | 6 | — | 0540-pro.js |
| freeFeatures | 34218 | 6 | — | 0540-pro.js |
| openPro | 34224 | 7 | — | 0540-pro.js |
| proStrip | 34235 | 18 | — | 0540-pro.js |
| fillPro | 34253 | 78 | — | 0540-pro.js |
| buyPro | 34331 | 4 | — | 0540-pro.js |
| restorePro | 34335 | 5 | — | 0540-pro.js |
| proChanged | 34341 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34357 | 30 | — | 0550-export.js |
| plainNumber | 34392 | 4 | — | 0550-export.js |
| clearHistImport | 34404 | 4 | histImport | 0550-export.js |
| importHistory | 34408 | 6 | histImport | 0550-export.js |
| csvContext | 34429 | 6 | — | 0550-export.js |
| readContext | 34435 | 13 | — | 0550-export.js |
| mapSnapshot | 34448 | 1 | — | 0550-export.js |
| fitFormOk | 34453 | 1 | — | 0550-export.js |
| histArith | 34459 | 28 | — | 0550-export.js |
| histValueOk | 34487 | 1 | — | 0550-export.js |
| histDec | 34495 | 1 | — | 0550-export.js |
| histKindCell | 34503 | 1 | — | 0550-export.js |
| histValueCell | 34510 | 1 | — | 0550-export.js |
| histSolFits | 34513 | 9 | — | 0550-export.js |
| histValueFits | 34525 | 21 | — | 0550-export.js |
| histToolFromFile | 34550 | 15 | — | 0550-export.js |
| histKeyExpr | 34566 | 1 | — | 0550-export.js |
| histFromComma | 34568 | 7 | — | 0550-export.js |
| histFromFile | 34579 | 6 | — | 0550-export.js |
| histExprFromFile | 34588 | 4 | — | 0550-export.js |
| histMinute | 34594 | 1 | — | 0550-export.js |
| histFileSame | 34607 | 23 | — | 0550-export.js |
| histAnswerKey | 34633 | 6 | — | 0550-export.js |
| histSameLine | 34642 | 2 | — | 0550-export.js |
| renumberRead | 34648 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34663 | 6 | — | 0550-export.js |
| parseHistoryFile | 34670 | 91 | — | 0550-export.js |
| histCsvKey | 34786 | 1 | — | 0550-export.js |
| readHistoryFile | 34795 | 85 | histPinned | 0550-export.js |
| historyFileText | 34884 | 1 | — | 0550-export.js |
| exportHistory | 34887 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34918 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34923 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34931 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34941 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34947 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34956 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34974 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35004 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35027 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35034 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35069 | 7 | — | 0570-back-pause.js |
| resetKeys | 35080 | 5 | — | 0570-back-pause.js |
| resetSheet | 35085 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35110 | 12 | — | 0570-back-pause.js |
| undoReady | 35124 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35128 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35130 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35133 | 7 | — | 0570-back-pause.js |
| resetAll | 35140 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35170 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35176 | 10 | — | 0570-back-pause.js |
| resetUndo | 35186 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35246 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35255 | 4 | — | 0570-back-pause.js |
| plainObj | 35259 | 1 | — | 0570-back-pause.js |
| keptInner | 35261 | 1 | — | 0570-back-pause.js |
| nameOk | 35263 | 1 | — | 0570-back-pause.js |
| textOk | 35264 | 1 | — | 0570-back-pause.js |
| defVarOk | 35265 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35266 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35269 | 2 | — | 0570-back-pause.js |
| backupValue | 35272 | 53 | — | 0570-back-pause.js |
| backupCheck | 35328 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35377 | 4 | — | 0570-back-pause.js |
| utf8Size | 35402 | 10 | — | 0570-back-pause.js |
| megabytes | 35412 | 1 | — | 0570-back-pause.js |
| groupedInt | 35413 | 1 | — | 0570-back-pause.js |
| backupOver | 35415 | 35 | — | 0570-back-pause.js |
| backupData | 35451 | 23 | — | 0570-back-pause.js |
| backupExport | 35474 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35511 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35525 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35543 | 13 | — | 0570-back-pause.js |
| backupArrived | 35557 | 7 | — | 0570-back-pause.js |
| backupSheet | 35565 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35595 | 12 | — | 0570-back-pause.js |
| backupApply | 35607 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35655 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35656 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35689 | 3 | — | 0580-boot.js |
| activeSkin | 35692 | 1 | — | 0580-boot.js |
| skinFace | 35694 | 6 | — | 0580-boot.js |
| openSettingAt | 35701 | 8 | — | 0580-boot.js |
| openThemes | 35710 | 5 | — | 0580-boot.js |
| closeSkinTip | 35720 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35721 | 21 | skinTip | 0580-boot.js |
| tellBars | 35745 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35755 | 7 | — | 0580-boot.js |
| addKeyHint | 35763 | 4 | — | 0580-boot.js |
| syncKeyHints | 35767 | 6 | — | 0580-boot.js |
| fitKeyHints | 35775 | 13 | — | 0580-boot.js |
| applyTheme | 35789 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35820 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35844 | 20 | — | 0580-boot.js |
| chooseLanguage | 35867 | 5 | — | 0580-boot.js |
| langAutoLabel | 35873 | 5 | — | 0580-boot.js |
| langAutoNote | 35878 | 1 | — | 0580-boot.js |
| setLanguage | 35879 | 25 | — | 0580-boot.js |
| boot | 35928 | 28 | — | 0580-boot.js |
| startupMark | 35961 | 8 | — | 0580-boot.js |
| startEngine | 35969 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
