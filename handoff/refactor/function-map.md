# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,973、ページの関数の一番上の関数 1,571、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22334 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30099 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29141 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23707 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22078 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5063 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27004 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25128 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15901 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33532 | 202 | settings | 0520-settings.js |
| openPlot | 13070 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21164 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24346 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31808 | 191 | tools | 0480-tools-1.js |
| openWhole | 8682 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18487 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20158 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19249 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16124 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20956 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30836 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28742 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25435 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31566 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16689 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15646 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10904 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15401 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13747 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20630 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11052 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27234 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10415 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25608 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7836 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25736 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29015 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11930 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35601 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5040 | 3 | 2 | commit, commitWork |
| stopping | 5040 | 3 | 2 | commit, commitWork |
| skinTip | 35666 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5040 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11392 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11930 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34348 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26449 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33861 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1520 | 2 | 1 | showPreview |
| progEl | 2180 | 2 | 1 | progBand |
| previewTimer | 3070 | 2 | 1 | exprChanged |
| busyTimer | 5040 | 2 | 1 | commitWork |
| flashTimer | 5334 | 2 | 1 | flashRecorded |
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
| previewRefs | 3357 | 9 | — | 0090-elements-2.js |
| runPreview | 3366 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3403 | 16 | — | 0090-elements-2.js |
| shownText | 3420 | 6 | — | 0090-elements-2.js |
| displayResult | 3426 | 6 | — | 0090-elements-2.js |
| copyResultText | 3434 | 5 | — | 0090-elements-2.js |
| latexOf | 3442 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3476 | 20 | — | 0090-elements-2.js |
| ungroupText | 3498 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3504 | 4 | — | 0090-elements-2.js |
| resultText | 3508 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3519 | 40 | — | 0090-elements-2.js |
| supText | 3572 | 1 | — | 0090-elements-2.js |
| topApprox | 3574 | 13 | — | 0090-elements-2.js |
| resultLines | 3588 | 7 | — | 0090-elements-2.js |
| hasUnits | 3596 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3601 | 7 | — | 0090-elements-2.js |
| numberNodes | 3611 | 41 | — | 0090-elements-2.js |
| plainInto | 3653 | 13 | — | 0090-elements-2.js |
| groupText | 3672 | 14 | — | 0090-elements-2.js |
| mathWords | 3690 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3754 | 8 | — | 0090-elements-2.js |
| mjLoad | 3768 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3788 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3825 | 7 | — | 0090-elements-2.js |
| showResult | 3832 | 20 | — | 0090-elements-2.js |
| showReply | 3852 | 1 | — | 0090-elements-2.js |
| fitLines | 3855 | 27 | — | 0090-elements-2.js |
| mathResult | 3888 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4028 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4029 | 6 | — | 0090-elements-2.js |
| endsOpen | 4036 | 1 | — | 0090-elements-2.js |
| localMessage | 4037 | 13 | — | 0090-elements-2.js |
| sayable | 4058 | 1 | — | 0090-elements-2.js |
| POLE | 4059 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4060 | 1 | — | 0090-elements-2.js |
| typedCall | 4062 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4073 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4086 | 1 | — | 0100-giac-1.js |
| casKind | 4087 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4106 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4118 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4128 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4138 | 10 | — | 0100-giac-1.js |
| casHint | 4149 | 13 | — | 0100-giac-1.js |
| casLoad | 4165 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4169 | 9 | — | 0100-giac-1.js |
| casFailText | 4180 | 1 | — | 0100-giac-1.js |
| casPlain | 4187 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4188 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4193 | 6 | — | 0100-giac-1.js |
| casSame | 4201 | 5 | — | 0100-giac-1.js |
| casNum | 4222 | 6 | — | 0100-giac-1.js |
| casClose | 4230 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4235 | 1 | — | 0100-giac-1.js |
| listOf | 4236 | 1 | — | 0100-giac-1.js |
| casCheck | 4237 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4345 | 5 | — | 0100-giac-1.js |
| casDefinite | 4355 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4407 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4439 | 23 | — | 0100-giac-1.js |
| topSplit | 4463 | 9 | — | 0100-giac-1.js |
| casAngled | 4478 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4484 | 12 | — | 0100-giac-1.js |
| casTry | 4496 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4631 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4650 | 65 | — | 0100-giac-1.js |
| topArgs | 4716 | 10 | — | 0100-giac-1.js |
| engineForm | 4730 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4731 | 77 | — | 0100-giac-1.js |
| exactAgain | 4819 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4830 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4867 | 15 | — | 0100-giac-1.js |
| quantityName | 4882 | 1 | — | 0100-giac-1.js |
| dimText | 4884 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4896 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4901 | 25 | — | 0100-giac-1.js |
| showPreview | 4934 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4946 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4947 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4948 | 36 | — | 0100-giac-1.js |
| inchHint | 4987 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4998 | 1 | — | 0100-giac-1.js |
| symbolNote | 5001 | 20 | — | 0100-giac-1.js |
| inchNote | 5021 | 11 | — | 0100-giac-1.js |
| cutMessage | 5033 | 6 | — | 0100-giac-1.js |
| commit | 5051 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5063 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5328 | 1 | — | 0100-giac-1.js |
| keptStale | 5329 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5331 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5335 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5342 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5386 | 19 | — | 0100-giac-1.js |
| releaseKept | 5407 | 31 | kept | 0100-giac-1.js |
| keptCut | 5443 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5491 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5514 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5524 | 16 | — | 0100-giac-1.js |
| definitionMade | 5540 | 27 | — | 0100-giac-1.js |
| setInput | 5567 | 8 | — | 0100-giac-1.js |
| hasAns | 5581 | 1 | — | 0110-giac-2.js |
| ansResolved | 5582 | 13 | — | 0110-giac-2.js |
| ansAgain | 5600 | 22 | ansLater | 0110-giac-2.js |
| announce | 5645 | 7 | — | 0110-giac-2.js |
| formBoxes | 5678 | 1 | — | 0110-giac-2.js |
| cfRow | 5680 | 1 | — | 0110-giac-2.js |
| cfCol | 5681 | 1 | — | 0110-giac-2.js |
| cfOp | 5682 | 1 | — | 0110-giac-2.js |
| cfBig | 5683 | 1 | — | 0110-giac-2.js |
| cfT | 5684 | 1 | — | 0110-giac-2.js |
| cfLbl | 5685 | 1 | — | 0110-giac-2.js |
| textWidth | 5785 | 1 | — | 0110-giac-2.js |
| cfTeX | 5787 | 1 | — | 0110-giac-2.js |
| renderTeX | 5788 | 4 | — | 0110-giac-2.js |
| scanBox | 5796 | 11 | — | 0110-giac-2.js |
| boxText | 5808 | 5 | — | 0110-giac-2.js |
| isName | 5813 | 1 | — | 0110-giac-2.js |
| asUnknown | 5816 | 5 | — | 0110-giac-2.js |
| formUnknown | 5824 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5826 | 9 | — | 0110-giac-2.js |
| formVar | 5836 | 5 | — | 0110-giac-2.js |
| formValue | 5841 | 10 | — | 0110-giac-2.js |
| eqNames | 5852 | 4 | — | 0110-giac-2.js |
| countEq | 5856 | 1 | — | 0110-giac-2.js |
| formProblems | 5858 | 36 | — | 0110-giac-2.js |
| formMissing | 5895 | 9 | — | 0110-giac-2.js |
| openForm | 5905 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6028 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6090 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6114 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6164 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6168 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6203 | 7 | — | 0110-giac-2.js |
| showCellPos | 6210 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6215 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6243 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6253 | 1 | — | 0110-giac-2.js |
| buildEquations | 6254 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6288 | 2 | — | 0110-giac-2.js |
| removeEquation | 6290 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6301 | 6 | — | 0110-giac-2.js |
| eqSide | 6308 | 5 | — | 0110-giac-2.js |
| solveExpr | 6313 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6327 | 4 | — | 0110-giac-2.js |
| closeForm | 6331 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6343 | 4 | — | 0110-giac-2.js |
| focusBox | 6350 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6359 | 11 | — | 0110-giac-2.js |
| formEnter | 6373 | 17 | — | 0110-giac-2.js |
| formChanged | 6390 | 67 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 8 | — | 0110-giac-2.js |
| hasX | 6978 | 1 | — | 0110-giac-2.js |
| hasVar | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 11 | — | 0110-giac-2.js |
| around | 7016 | 1 | — | 0110-giac-2.js |
| pairText | 7017 | 1 | — | 0110-giac-2.js |
| formGraph | 7018 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7102 | 11 | — | 0120-giac-3.js |
| plotSystem | 7114 | 15 | — | 0120-giac-3.js |
| matrixRows | 7140 | 15 | — | 0120-giac-3.js |
| graphRoute | 7155 | 32 | — | 0120-giac-3.js |
| graphOf | 7187 | 23 | — | 0120-giac-3.js |
| graphLabel | 7211 | 2 | — | 0120-giac-3.js |
| plottable | 7218 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7227 | 1 | — | 0120-giac-3.js |
| beforeClose | 7229 | 4 | — | 0120-giac-3.js |
| selectBox | 7235 | 17 | — | 0120-giac-3.js |
| firstPart | 7254 | 5 | — | 0120-giac-3.js |
| referenceParts | 7272 | 1 | — | 0120-giac-3.js |
| referenceText | 7273 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7274 | 1 | — | 0120-giac-3.js |
| lineRefs | 7276 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7277 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7299 | 16 | — | 0120-giac-3.js |
| rowValue | 7320 | 7 | — | 0120-giac-3.js |
| insertText | 7330 | 7 | — | 0120-giac-3.js |
| wrapValue | 7337 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7351 | 7 | — | 0120-giac-3.js |
| roundHowText | 7359 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7365 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7390 | 4 | — | 0120-giac-3.js |
| halfUlp | 7395 | 5 | — | 0120-giac-3.js |
| keptValue | 7407 | 7 | — | 0120-giac-3.js |
| applyUnc | 7416 | 10 | — | 0120-giac-3.js |
| settlePM | 7430 | 1 | — | 0120-giac-3.js |
| settleUnc | 7435 | 21 | — | 0120-giac-3.js |
| pmRight | 7474 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7475 | 1 | — | 0120-giac-3.js |
| lossKind | 7476 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7491 | 1 | — | 0120-giac-3.js |
| lossFound | 7494 | 17 | — | 0120-giac-3.js |
| settleLoss | 7513 | 31 | — | 0120-giac-3.js |
| lossPreview | 7546 | 6 | — | 0120-giac-3.js |
| decParts | 7554 | 6 | — | 0120-giac-3.js |
| sigDigits | 7561 | 1 | — | 0120-giac-3.js |
| roundSig | 7563 | 12 | — | 0120-giac-3.js |
| decAgree | 7576 | 7 | — | 0120-giac-3.js |
| curPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7588 | 1 | — | 0120-giac-3.js |
| ansBack | 7604 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7623 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7626 | 1 | — | 0120-giac-3.js |
| bigTried | 7627 | 1 | — | 0120-giac-3.js |
| hpGet | 7628 | 1 | — | 0120-giac-3.js |
| selUnc | 7632 | 5 | — | 0120-giac-3.js |
| lineUsable | 7638 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7640 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7644 | 5 | — | 0120-giac-3.js |
| refApprox | 7650 | 10 | — | 0120-giac-3.js |
| refineRefs | 7664 | 30 | — | 0120-giac-3.js |
| lineAgain | 7699 | 1 | — | 0120-giac-3.js |
| bigExact | 7700 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7742 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7754 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7760 | 4 | — | 0120-giac-3.js |
| insertResult | 7765 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7803 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7812 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7814 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7820 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7821 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7829 | 1 | — | 0120-giac-3.js |
| renderHistory | 7837 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7876 | 4 | — | 0120-giac-3.js |
| drawOlder | 7880 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7895 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7899 | 12 | — | 0120-giac-3.js |
| historyItem | 7912 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7975 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8001 | 16 | — | 0120-giac-3.js |
| oneItems | 8022 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8023 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8024 | 11 | — | 0120-giac-3.js |
| oneLines | 8035 | 14 | — | 0120-giac-3.js |
| edgeFade | 8051 | 6 | — | 0120-giac-3.js |
| fadeSel | 8061 | 1 | — | 0120-giac-3.js |
| fadesIn | 8062 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8075 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8084 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8110 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8161 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8162 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8170 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8204 | 89 | — | 0120-giac-3.js |
| functionOfX | 8296 | 8 | — | 0120-giac-3.js |
| outerParens | 8305 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8324 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8383 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8393 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8403 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8416 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8420 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8432 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8443 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8480 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8507 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8527 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8640 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8682 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8871 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8936 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8968 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8988 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10100 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10112 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10135 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10138 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10142 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10159 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10160 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10172 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10183 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10245 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10284 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10399 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10441 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10448 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10449 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10462 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10463 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10464 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10470 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10496 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10504 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10570 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10612 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10621 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10630 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10639 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10649 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10663 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10679 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10684 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10696 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10697 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10698 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10700 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10703 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10707 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10710 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10721 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10722 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10739 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10754 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10755 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10757 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10795 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10811 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10831 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10832 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10843 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10856 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10890 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10904 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11044 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11053 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11071 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11080 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11101 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11107 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11128 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11134 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11144 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11159 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11191 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11196 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11235 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11254 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11298 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11365 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11373 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11393 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11398 | 14 | — | 0160-examples.js |
| runStarter | 11412 | 6 | nextOpts | 0160-examples.js |
| useExample | 11560 | 5 | — | 0160-examples.js |
| openExamples | 11565 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11599 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11634 | 7 | — | 0170-catalogs.js |
| catName | 11678 | 1 | — | 0170-catalogs.js |
| openCatalog | 11797 | 73 | — | 0170-catalogs.js |
| catalogRow | 11870 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11903 | 11 | — | 0170-catalogs.js |
| useItem | 11914 | 5 | — | 0170-catalogs.js |
| unitText | 11956 | 5 | — | 0170-catalogs.js |
| loadSugData | 11961 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11968 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11996 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12012 | 15 | — | 0170-catalogs.js |
| unitsIn | 12029 | 14 | — | 0170-catalogs.js |
| unitNote | 12043 | 1 | — | 0170-catalogs.js |
| conversionChips | 12045 | 13 | — | 0170-catalogs.js |
| nameChips | 12060 | 40 | — | 0170-catalogs.js |
| unitCategory | 12101 | 4 | — | 0170-catalogs.js |
| showSuggest | 12105 | 11 | — | 0170-catalogs.js |
| applySuggest | 12117 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12138 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12178 | 62 | — | 0170-catalogs.js |
| argContext | 12245 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12263 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12298 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12326 | 1 | — | 0180-plot.js |
| topParts | 12328 | 12 | — | 0180-plot.js |
| topEquals | 12341 | 9 | — | 0180-plot.js |
| lineItems | 12353 | 28 | — | 0180-plot.js |
| equal2dKey | 12385 | 1 | — | 0180-plot.js |
| equal2dFor | 12386 | 9 | — | 0180-plot.js |
| plotItems | 12395 | 7 | — | 0180-plot.js |
| itemDefines | 12405 | 1 | — | 0180-plot.js |
| boxKind | 12419 | 1 | — | 0180-plot.js |
| tRange | 12421 | 1 | — | 0180-plot.js |
| sampleCurve | 12423 | 27 | — | 0180-plot.js |
| marchCells | 12452 | 48 | — | 0180-plot.js |
| gridAxis | 12500 | 1 | — | 0180-plot.js |
| computeImplicit | 12502 | 50 | — | 0180-plot.js |
| implicitWindow | 12553 | 8 | — | 0180-plot.js |
| shownExpr | 12564 | 1 | — | 0180-plot.js |
| setItems | 12565 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12605 | 1 | — | 0190-sliders.js |
| sliderLetters | 12607 | 13 | — | 0190-sliders.js |
| withSliders | 12621 | 4 | — | 0190-sliders.js |
| sliderOf | 12628 | 9 | — | 0190-sliders.js |
| sliderSet | 12637 | 5 | — | 0190-sliders.js |
| sliderNum | 12643 | 5 | — | 0190-sliders.js |
| sliderValues | 12648 | 5 | — | 0190-sliders.js |
| sliderShown | 12653 | 1 | — | 0190-sliders.js |
| sliderBox | 12656 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12782 | 22 | — | 0190-sliders.js |
| sliderGif | 12806 | 39 | — | 0190-sliders.js |
| frameWithBand | 12846 | 12 | — | 0190-sliders.js |
| closedCurve | 12860 | 6 | — | 0190-sliders.js |
| selfCrossings | 12872 | 35 | — | 0190-sliders.js |
| crossesItself | 12907 | 38 | — | 0190-sliders.js |
| overlapShare | 12948 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12984 | 1 | — | 0190-sliders.js |
| curveValue | 12985 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12999 | 23 | — | 0190-sliders.js |
| computeCurves | 13022 | 9 | — | 0190-sliders.js |
| curvesBox | 13032 | 8 | — | 0190-sliders.js |
| drawCurves | 13040 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13060 | 10 | — | 0190-sliders.js |
| openPlot | 13070 | 197 | — | 0190-sliders.js |
| openPlotWith | 13275 | 30 | — | 0190-sliders.js |
| askEngine | 13311 | 4 | — | 0190-sliders.js |
| numValue | 13319 | 4 | — | 0190-sliders.js |
| exactText | 13324 | 4 | — | 0190-sliders.js |
| applyPending | 13329 | 45 | — | 0190-sliders.js |
| compute | 13374 | 92 | — | 0190-sliders.js |
| autoView | 13466 | 50 | — | 0190-sliders.js |
| ctlRoom | 13517 | 4 | — | 0190-sliders.js |
| withoutRoom | 13522 | 5 | — | 0190-sliders.js |
| gifRoom | 13528 | 5 | — | 0190-sliders.js |
| niceStep | 13533 | 6 | — | 0190-sliders.js |
| engineNum | 13540 | 3 | — | 0190-sliders.js |
| fmt | 13544 | 7 | — | 0190-sliders.js |
| gridValues | 13553 | 8 | — | 0190-sliders.js |
| viewOk | 13562 | 4 | — | 0190-sliders.js |
| draw | 13566 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13677 | 27 | — | 0190-sliders.js |
| shortValue | 13706 | 10 | — | 0190-sliders.js |
| zoom | 13716 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13747 | 134 | — | 0190-sliders.js |
| showPoint | 13881 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13907 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13956 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13957 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13962 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13978 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13982 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13983 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13998 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14025 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14035 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14056 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14108 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14112 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14115 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14124 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14135 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14146 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14157 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14181 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14194 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14215 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14229 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14248 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14268 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14281 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14308 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14310 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14315 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14338 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14357 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14380 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14386 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14393 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14412 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14438 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14450 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14463 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14470 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14471 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14473 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14474 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14480 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14497 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14524 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14592 | 56 | — | 0230-area.js |
| syncAreaBox | 14649 | 8 | — | 0230-area.js |
| setAreaOpen | 14659 | 11 | — | 0230-area.js |
| revToggled | 14672 | 11 | — | 0230-area.js |
| revFailed | 14691 | 6 | — | 0230-area.js |
| revLit | 14697 | 1 | — | 0230-area.js |
| revTo3d | 14698 | 25 | — | 0230-area.js |
| revHint | 14725 | 5 | — | 0230-area.js |
| revReady | 14732 | 7 | — | 0230-area.js |
| buildShapes | 14743 | 27 | — | 0230-area.js |
| buildShapes2d | 14770 | 1 | — | 0230-area.js |
| drawShape2d | 14773 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14784 | 19 | — | 0230-area.js |
| areaG | 14803 | 1 | — | 0230-area.js |
| areaTyped | 14807 | 1 | — | 0230-area.js |
| areaPairChanged | 14808 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14875 | 16 | — | 0230-area.js |
| findCrossings | 14893 | 32 | — | 0230-area.js |
| niceNumber | 14927 | 14 | — | 0230-area.js |
| short | 14941 | 1 | — | 0230-area.js |
| numberPart | 14943 | 4 | — | 0230-area.js |
| splitRoots | 14948 | 8 | — | 0230-area.js |
| computeArea | 14959 | 10 | — | 0230-area.js |
| areaKey | 14970 | 4 | — | 0230-area.js |
| showAreaMode | 14974 | 7 | — | 0230-area.js |
| setAreaMode | 14981 | 11 | — | 0230-area.js |
| revealArea | 14993 | 9 | — | 0230-area.js |
| computeAreaOnly | 15003 | 72 | — | 0230-area.js |
| numberPartVec | 15075 | 1 | — | 0230-area.js |
| seriesY | 15078 | 11 | — | 0230-area.js |
| drawArea | 15089 | 88 | — | 0230-area.js |
| fmtK | 15178 | 5 | — | 0230-area.js |
| revState | 15184 | 4 | — | 0230-area.js |
| revUndoable | 15188 | 12 | — | 0230-area.js |
| revRestore | 15200 | 7 | — | 0230-area.js |
| revOpen | 15208 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15227 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15228 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15230 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15235 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15245 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15248 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15261 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15295 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15302 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15310 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15330 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15340 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15344 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15399 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15401 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15539 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15566 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15646 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15790 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15822 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15835 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15851 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15852 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15854 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15866 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15879 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15886 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15890 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15901 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16107 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16124 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16290 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16308 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16311 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16335 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16355 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16362 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16387 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16400 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16466 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16580 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16615 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16628 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16658 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16680 | 1 | — | 0260-volume.js |
| shapeTo3d | 16682 | 7 | — | 0260-volume.js |
| buildVolume3d | 16689 | 143 | — | 0260-volume.js |
| volumeAuto | 16834 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16846 | 6 | — | 0260-volume.js |
| drawSphere | 16854 | 25 | — | 0260-volume.js |
| clearVolume | 16880 | 8 | — | 0260-volume.js |
| setVolumeShade | 16890 | 15 | — | 0260-volume.js |
| solidNow | 16913 | 7 | — | 0260-volume.js |
| showSolidValues | 16920 | 17 | — | 0260-volume.js |
| solidRefresh | 16938 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16943 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16950 | 30 | — | 0260-volume.js |
| volumeSetup | 16981 | 10 | — | 0260-volume.js |
| realRegion | 17001 | 9 | — | 0260-volume.js |
| findRealRegion | 17010 | 58 | — | 0260-volume.js |
| signChanges | 17069 | 9 | — | 0260-volume.js |
| polar | 17078 | 1 | — | 0260-volume.js |
| regionExpr | 17081 | 6 | — | 0260-volume.js |
| regionNumeric | 17089 | 10 | — | 0260-volume.js |
| regionDigits | 17100 | 1 | — | 0260-volume.js |
| regionExact | 17106 | 1 | — | 0260-volume.js |
| regionIntegral | 17109 | 9 | — | 0260-volume.js |
| aboutValue | 17119 | 1 | — | 0260-volume.js |
| computeVolume | 17122 | 32 | — | 0260-volume.js |
| encOffer | 17157 | 9 | — | 0260-volume.js |
| computeSurface | 17168 | 64 | — | 0260-volume.js |
| encD | 17255 | 1 | — | 0260-volume.js |
| encGrid | 17257 | 5 | — | 0260-volume.js |
| encParts | 17263 | 22 | — | 0260-volume.js |
| encEdge | 17287 | 14 | — | 0260-volume.js |
| nearSimples | 17302 | 12 | — | 0260-volume.js |
| nearSimple | 17314 | 1 | — | 0260-volume.js |
| shiftSq | 17316 | 1 | — | 0260-volume.js |
| encValues | 17318 | 1 | — | 0260-volume.js |
| encRound | 17320 | 39 | — | 0260-volume.js |
| encRect | 17361 | 33 | — | 0260-volume.js |
| encSum | 17396 | 28 | — | 0260-volume.js |
| encNumeric | 17426 | 6 | — | 0260-volume.js |
| encText | 17433 | 12 | — | 0260-volume.js |
| encExpr | 17447 | 13 | — | 0260-volume.js |
| encIntegral | 17462 | 20 | — | 0260-volume.js |
| encRegion | 17485 | 34 | — | 0260-volume.js |
| computeEnclosed | 17520 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17610 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17611 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17625 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17642 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17644 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17743 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17815 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17832 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17832 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17834 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17841 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17856 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17864 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17870 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17904 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17914 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17926 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18010 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18016 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18034 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18107 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18109 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18118 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18143 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18174 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18240 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18260 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18273 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18284 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18285 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18291 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18341 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18342 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18348 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18372 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18381 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18412 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18419 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18422 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18429 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18447 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18451 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18474 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18481 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18486 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18487 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18667 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18680 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18730 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18738 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18754 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18788 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18806 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18807 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18814 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18820 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18832 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18837 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18852 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18871 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18892 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18942 | 10 | — | 0290-3d-plot-1.js |
| labText | 18953 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18956 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18957 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18968 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18983 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18988 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19007 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19022 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19051 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19053 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19055 | 1 | — | 0290-3d-plot-1.js |
| digits | 19057 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19067 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19071 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19078 | 29 | — | 0290-3d-plot-1.js |
| digText | 19108 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19117 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19119 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19121 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19125 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19137 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19217 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19226 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19242 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19249 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19418 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19445 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19474 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19495 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19507 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19520 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19533 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19593 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19596 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19625 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19703 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19734 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19776 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19822 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19829 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19835 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19844 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19849 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19855 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19856 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19857 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19861 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19862 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19863 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19871 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19923 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19947 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20004 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20034 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20065 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20089 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20096 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20151 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20158 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20369 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20388 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20431 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20434 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20435 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20437 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20441 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20447 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20562 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20610 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20630 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20765 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20778 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20835 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20956 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21121 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21164 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21364 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21385 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21387 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21398 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21417 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21448 | 1 | — | 0310-3d-plot-3.js |
| pp | 21450 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21453 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21460 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21470 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21477 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21515 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21555 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21563 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21570 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21600 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21602 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21609 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21626 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21640 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21715 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21830 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21900 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21929 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21982 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22007 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22066 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22078 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22330 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22334 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23117 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23130 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23151 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23182 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23402 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23403 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23405 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23414 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23415 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23417 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23420 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23421 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23427 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23438 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23439 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23452 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23485 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23497 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23517 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23540 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23564 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23585 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23600 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23620 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23645 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23655 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23678 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23707 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24231 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24237 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24239 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24258 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24316 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24320 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24326 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24334 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24346 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24548 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24551 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24554 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24555 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24556 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24582 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24589 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24601 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24610 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24630 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24653 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24659 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24663 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24682 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24720 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24764 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24798 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24800 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24801 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24807 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24809 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24821 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24834 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24846 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24857 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24876 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24889 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24911 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24918 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24930 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24935 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24980 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25008 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25023 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25060 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25128 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25339 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25364 | 14 | — | 0380-user-definitions.js |
| noteNames | 25379 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25395 | 26 | — | 0380-user-definitions.js |
| renameDef | 25425 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25434 | 1 | — | 0380-user-definitions.js |
| openDefs | 25435 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25582 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25590 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25609 | 9 | — | 0390-exchange-rates.js |
| openRates | 25618 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25652 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25662 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25663 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25672 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25683 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25693 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25737 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25757 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25768 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25781 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25794 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25795 | 28 | — | 0400-history-search-selection.js |
| selKey | 25828 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25829 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25853 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25878 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25886 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25914 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25922 | 12 | — | 0400-history-search-selection.js |
| selMore | 25934 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26007 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26012 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26024 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26025 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26041 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26050 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26075 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26100 | 12 | — | 0410-memory-keys.js |
| showMemory | 26112 | 6 | — | 0410-memory-keys.js |
| memOp | 26124 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26141 | 3 | — | 0410-memory-keys.js |
| memAdd | 26144 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26194 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26211 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26221 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26227 | 5 | — | 0420-what-is-new.js |
| closeNews | 26234 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26235 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26280 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26303 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26304 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26307 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26318 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26320 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26349 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26359 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26364 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26373 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26423 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26425 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26441 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26450 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26459 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26477 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26499 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26517 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26526 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26543 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26546 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26552 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26561 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26571 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26582 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26605 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26626 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26627 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26641 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26647 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26653 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26668 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26772 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26779 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26807 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26813 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26822 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26829 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26838 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26843 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26848 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26849 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26850 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26859 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26864 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26875 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26882 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26906 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26909 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26926 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26957 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26964 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26967 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26970 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26974 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26985 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27004 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27219 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27237 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27239 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27247 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27250 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27259 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27266 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27273 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27301 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27302 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27306 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27318 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27332 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27394 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27427 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27516 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27529 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27562 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27625 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27627 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27663 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27670 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27672 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27673 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27675 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27675 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27676 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27678 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27680 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27681 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27684 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27688 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27688 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27690 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27691 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27692 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27694 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27696 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27709 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27715 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27718 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27719 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27723 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27784 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27794 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27804 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27907 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27982 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28032 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28105 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28145 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28150 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28156 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28214 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28223 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28251 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28297 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28316 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28322 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28328 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28374 | 1 | — | 0450-conversion.js |
| fuelFrom | 28375 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28378 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28397 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28399 | 5 | — | 0460-statistics-1.js |
| statNum | 28405 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28420 | 5 | — | 0460-statistics-1.js |
| statVal | 28429 | 4 | — | 0460-statistics-1.js |
| statPlain | 28441 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28452 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28464 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28476 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28489 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28496 | 4 | — | 0460-statistics-1.js |
| statMedian | 28506 | 1 | — | 0460-statistics-1.js |
| statSum | 28510 | 5 | — | 0460-statistics-1.js |
| statOne | 28516 | 17 | — | 0460-statistics-1.js |
| allSame | 28536 | 1 | — | 0460-statistics-1.js |
| statLine | 28539 | 17 | — | 0460-statistics-1.js |
| statR2 | 28558 | 10 | — | 0460-statistics-1.js |
| statModels | 28569 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28688 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28698 | 14 | — | 0460-statistics-1.js |
| slipKey | 28740 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28742 | 155 | — | 0460-statistics-1.js |
| importDecode | 28912 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28929 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28950 | 7 | — | 0460-statistics-1.js |
| importParse | 28958 | 33 | — | 0460-statistics-1.js |
| importFailText | 28991 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29002 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29017 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29092 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29116 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29122 | 2 | — | 0460-statistics-1.js |
| noteWord | 29125 | 1 | — | 0460-statistics-1.js |
| noteUses | 29127 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29141 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29804 | 9 | — | 0460-statistics-1.js |
| DISTS | 29814 | 7 | — | 0460-statistics-1.js |
| distCheck | 29823 | 7 | — | 0460-statistics-1.js |
| distPdf | 29831 | 14 | — | 0460-statistics-1.js |
| distMoments | 29866 | 7 | — | 0470-statistics-2.js |
| distRange | 29873 | 8 | — | 0470-statistics-2.js |
| distExpr | 29887 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29904 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29947 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29975 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29991 | 8 | — | 0470-statistics-2.js |
| tickNum | 29999 | 1 | — | 0470-statistics-2.js |
| binStep | 30003 | 10 | — | 0470-statistics-2.js |
| statPoly | 30014 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30035 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30037 | 1 | — | 0470-statistics-2.js |
| statsNow | 30043 | 1 | — | 0470-statistics-2.js |
| statsWith | 30050 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30062 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30085 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30099 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30836 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31201 | 1 | — | 0480-tools-1.js |
| toolMatches | 31202 | 6 | — | 0480-tools-1.js |
| toolTexts | 31213 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31226 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31235 | 4 | — | 0480-tools-1.js |
| toolMoment | 31244 | 1 | — | 0480-tools-1.js |
| toolCopy | 31245 | 1 | — | 0480-tools-1.js |
| toolKeep | 31246 | 1 | — | 0480-tools-1.js |
| toolMemo | 31248 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31249 | 1 | — | 0480-tools-1.js |
| itApi | 31250 | 8 | — | 0480-tools-1.js |
| loadCAD | 31259 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31265 | 4 | — | 0480-tools-1.js |
| cadApi | 31269 | 12 | — | 0480-tools-1.js |
| openCAD | 31281 | 4 | — | 0480-tools-1.js |
| pickCad | 31287 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31312 | 8 | — | 0480-tools-1.js |
| cadArrived | 31320 | 26 | — | 0480-tools-1.js |
| loadAR | 31347 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31350 | 4 | — | 0480-tools-1.js |
| arApi | 31356 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31363 | 3 | — | 0480-tools-1.js |
| loadTech | 31369 | 4 | — | 0480-tools-1.js |
| jsonOf | 31373 | 1 | — | 0480-tools-1.js |
| techApi | 31374 | 23 | — | 0480-tools-1.js |
| openTech | 31397 | 3 | — | 0480-tools-1.js |
| addToolLine | 31402 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31415 | 1 | — | 0480-tools-1.js |
| itKindOf | 31420 | 15 | — | 0480-tools-1.js |
| itWork | 31435 | 4 | — | 0480-tools-1.js |
| itPreview | 31440 | 8 | — | 0480-tools-1.js |
| itCommit | 31449 | 8 | — | 0480-tools-1.js |
| updateItBand | 31460 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31476 | 3 | — | 0480-tools-1.js |
| useTool | 31479 | 11 | — | 0480-tools-1.js |
| toolRow | 31490 | 5 | — | 0480-tools-1.js |
| openTools | 31495 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31538 | 2 | — | 0480-tools-1.js |
| PV | 31541 | 23 | — | 0480-tools-1.js |
| PHYS | 31566 | 144 | — | 0480-tools-1.js |
| sigDigits | 31711 | 8 | — | 0480-tools-1.js |
| sigRound | 31721 | 13 | — | 0480-tools-1.js |
| unitShow | 31735 | 1 | — | 0480-tools-1.js |
| supNum | 31736 | 1 | — | 0480-tools-1.js |
| unitDim | 31739 | 8 | — | 0480-tools-1.js |
| physValue | 31749 | 11 | — | 0480-tools-1.js |
| physParse | 31761 | 6 | — | 0480-tools-1.js |
| physSolve | 31768 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31808 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32007 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32008 | 1 | — | 0480-tools-1.js |
| prRng | 32011 | 5 | — | 0480-tools-1.js |
| prGcd | 32016 | 1 | — | 0480-tools-1.js |
| prQ | 32017 | 1 | — | 0480-tools-1.js |
| prQtext | 32018 | 1 | — | 0480-tools-1.js |
| prPoly | 32021 | 9 | — | 0480-tools-1.js |
| prMake | 32031 | 75 | — | 0480-tools-1.js |
| prSteps | 32107 | 1 | — | 0480-tools-1.js |
| prAsk | 32108 | 6 | — | 0480-tools-1.js |
| prAnswer | 32115 | 8 | — | 0480-tools-1.js |
| prParts | 32124 | 7 | — | 0480-tools-1.js |
| prJudge | 32132 | 23 | — | 0480-tools-1.js |
| prHint | 32156 | 11 | — | 0480-tools-1.js |
| prRedo | 32167 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32168 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32169 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32173 | 2 | — | 0480-tools-1.js |
| prIsIT | 32175 | 1 | — | 0480-tools-1.js |
| prSub | 32176 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32177 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32178 | 76 | — | 0480-tools-1.js |
| prAskIT | 32254 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32280 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32292 | 18 | — | 0480-tools-1.js |
| prHintIT | 32311 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32339 | 32 | — | 0480-tools-1.js |
| itGoName | 32487 | 6 | — | 0490-tools-2.js |
| itGo | 32493 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32498 | 23 | — | 0490-tools-2.js |
| openITIndex | 32521 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32535 | 13 | — | 0490-tools-2.js |
| prPrint | 32548 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32558 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32668 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32752 | 1 | — | 0490-tools-2.js |
| cardOf | 32761 | 1 | — | 0490-tools-2.js |
| levelName | 32762 | 1 | — | 0490-tools-2.js |
| openLearn | 32763 | 30 | — | 0490-tools-2.js |
| cardGraph | 32794 | 34 | — | 0490-tools-2.js |
| cardExample | 32831 | 18 | — | 0490-tools-2.js |
| cardSection | 32849 | 1 | — | 0490-tools-2.js |
| symLearned | 32866 | 1 | — | 0490-tools-2.js |
| symDictInto | 32867 | 26 | — | 0490-tools-2.js |
| symExample | 32895 | 5 | — | 0490-tools-2.js |
| symSlider | 32901 | 25 | — | 0490-tools-2.js |
| openSymCard | 32927 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32954 | 33 | — | 0490-tools-2.js |
| openCard | 32988 | 34 | — | 0490-tools-2.js |
| autoArgs | 33023 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33033 | 27 | — | 0490-tools-2.js |
| keyWhere | 33064 | 8 | — | 0490-tools-2.js |
| howShown | 33072 | 1 | — | 0490-tools-2.js |
| howGo | 33073 | 1 | — | 0490-tools-2.js |
| howRow | 33074 | 9 | — | 0490-tools-2.js |
| cardForLine | 33084 | 24 | — | 0490-tools-2.js |
| cardKeys | 33109 | 1 | — | 0490-tools-2.js |
| cardHow | 33114 | 7 | — | 0490-tools-2.js |
| lsE | 33122 | 1 | — | 0490-tools-2.js |
| lsS | 33123 | 1 | — | 0490-tools-2.js |
| lessonFill | 33134 | 10 | — | 0490-tools-2.js |
| prHow | 33145 | 1 | — | 0490-tools-2.js |
| unitSheet | 33148 | 10 | — | 0490-tools-2.js |
| newestLine | 33161 | 1 | — | 0490-tools-2.js |
| openToolId | 33162 | 1 | — | 0490-tools-2.js |
| open3dTry | 33163 | 7 | — | 0490-tools-2.js |
| needLine | 33170 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33171 | 36 | — | 0490-tools-2.js |
| openAppCard | 33207 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33226 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33231 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33239 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33251 | 8 | — | 0500-lists.js |
| openLists | 33259 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33269 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33328 | 2 | — | 0510-result-actions.js |
| copyActs | 33330 | 1 | — | 0510-result-actions.js |
| valueSheet | 33331 | 6 | — | 0510-result-actions.js |
| resultSheet | 33339 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33353 | 7 | — | 0510-result-actions.js |
| keepResult | 33365 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33532 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33734 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33770 | 10 | — | 0520-settings.js |
| fitBar | 33786 | 8 | — | 0520-settings.js |
| fitEntry | 33804 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33820 | 10 | — | 0520-settings.js |
| precisionSheet | 33831 | 14 | — | 0520-settings.js |
| cycle | 33845 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33871 | 5 | — | 0530-about.js |
| shareApp | 33877 | 6 | — | 0530-about.js |
| sendFeedback | 33885 | 9 | — | 0530-about.js |
| openAbout | 33894 | 51 | — | 0530-about.js |
| loadLicenses | 33946 | 10 | — | 0530-about.js |
| openLicenses | 33956 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33986 | 1 | — | 0540-pro.js |
| proPrompt | 33992 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34029 | 5 | — | 0540-pro.js |
| openTerms | 34037 | 1 | — | 0540-pro.js |
| cautionLine | 34043 | 4 | — | 0540-pro.js |
| joinSentences | 34048 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34053 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34065 | 1 | — | 0540-pro.js |
| PRO_LINE | 34067 | 24 | — | 0540-pro.js |
| PRO_INFO | 34092 | 32 | — | 0540-pro.js |
| proFeatures | 34128 | 7 | — | 0540-pro.js |
| proIco | 34158 | 6 | — | 0540-pro.js |
| freeFeatures | 34165 | 6 | — | 0540-pro.js |
| openPro | 34171 | 7 | — | 0540-pro.js |
| proStrip | 34182 | 18 | — | 0540-pro.js |
| fillPro | 34200 | 78 | — | 0540-pro.js |
| buyPro | 34278 | 4 | — | 0540-pro.js |
| restorePro | 34282 | 5 | — | 0540-pro.js |
| proChanged | 34288 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34304 | 30 | — | 0550-export.js |
| plainNumber | 34339 | 4 | — | 0550-export.js |
| clearHistImport | 34351 | 4 | histImport | 0550-export.js |
| importHistory | 34355 | 6 | histImport | 0550-export.js |
| csvContext | 34376 | 6 | — | 0550-export.js |
| readContext | 34382 | 13 | — | 0550-export.js |
| mapSnapshot | 34395 | 1 | — | 0550-export.js |
| fitFormOk | 34400 | 1 | — | 0550-export.js |
| histArith | 34406 | 28 | — | 0550-export.js |
| histValueOk | 34434 | 1 | — | 0550-export.js |
| histDec | 34442 | 1 | — | 0550-export.js |
| histKindCell | 34450 | 1 | — | 0550-export.js |
| histValueCell | 34457 | 1 | — | 0550-export.js |
| histSolFits | 34460 | 9 | — | 0550-export.js |
| histValueFits | 34472 | 21 | — | 0550-export.js |
| histToolFromFile | 34497 | 15 | — | 0550-export.js |
| histKeyExpr | 34513 | 1 | — | 0550-export.js |
| histFromComma | 34515 | 7 | — | 0550-export.js |
| histFromFile | 34526 | 6 | — | 0550-export.js |
| histExprFromFile | 34535 | 4 | — | 0550-export.js |
| histMinute | 34541 | 1 | — | 0550-export.js |
| histFileSame | 34554 | 23 | — | 0550-export.js |
| histAnswerKey | 34580 | 6 | — | 0550-export.js |
| histSameLine | 34589 | 2 | — | 0550-export.js |
| renumberRead | 34595 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34610 | 6 | — | 0550-export.js |
| parseHistoryFile | 34617 | 91 | — | 0550-export.js |
| histCsvKey | 34733 | 1 | — | 0550-export.js |
| readHistoryFile | 34742 | 85 | histPinned | 0550-export.js |
| historyFileText | 34831 | 1 | — | 0550-export.js |
| exportHistory | 34834 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34865 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34870 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34878 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34888 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34894 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34903 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34921 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34951 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34974 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34981 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35016 | 7 | — | 0570-back-pause.js |
| resetKeys | 35027 | 5 | — | 0570-back-pause.js |
| resetSheet | 35032 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35057 | 12 | — | 0570-back-pause.js |
| undoReady | 35071 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35075 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35077 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35080 | 7 | — | 0570-back-pause.js |
| resetAll | 35087 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35117 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35123 | 10 | — | 0570-back-pause.js |
| resetUndo | 35133 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35193 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35202 | 4 | — | 0570-back-pause.js |
| plainObj | 35206 | 1 | — | 0570-back-pause.js |
| keptInner | 35208 | 1 | — | 0570-back-pause.js |
| nameOk | 35210 | 1 | — | 0570-back-pause.js |
| textOk | 35211 | 1 | — | 0570-back-pause.js |
| defVarOk | 35212 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35213 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35216 | 2 | — | 0570-back-pause.js |
| backupValue | 35219 | 53 | — | 0570-back-pause.js |
| backupCheck | 35275 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35324 | 4 | — | 0570-back-pause.js |
| utf8Size | 35349 | 10 | — | 0570-back-pause.js |
| megabytes | 35359 | 1 | — | 0570-back-pause.js |
| groupedInt | 35360 | 1 | — | 0570-back-pause.js |
| backupOver | 35362 | 35 | — | 0570-back-pause.js |
| backupData | 35398 | 23 | — | 0570-back-pause.js |
| backupExport | 35421 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35458 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35472 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35490 | 13 | — | 0570-back-pause.js |
| backupArrived | 35504 | 7 | — | 0570-back-pause.js |
| backupSheet | 35512 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35542 | 12 | — | 0570-back-pause.js |
| backupApply | 35554 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35602 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35603 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35636 | 3 | — | 0580-boot.js |
| activeSkin | 35639 | 1 | — | 0580-boot.js |
| skinFace | 35641 | 6 | — | 0580-boot.js |
| openSettingAt | 35648 | 8 | — | 0580-boot.js |
| openThemes | 35657 | 5 | — | 0580-boot.js |
| closeSkinTip | 35667 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35668 | 21 | skinTip | 0580-boot.js |
| tellBars | 35692 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35702 | 7 | — | 0580-boot.js |
| addKeyHint | 35710 | 4 | — | 0580-boot.js |
| syncKeyHints | 35714 | 6 | — | 0580-boot.js |
| fitKeyHints | 35722 | 13 | — | 0580-boot.js |
| applyTheme | 35736 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35767 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35791 | 20 | — | 0580-boot.js |
| chooseLanguage | 35814 | 5 | — | 0580-boot.js |
| langAutoLabel | 35820 | 5 | — | 0580-boot.js |
| langAutoNote | 35825 | 1 | — | 0580-boot.js |
| setLanguage | 35826 | 25 | — | 0580-boot.js |
| boot | 35875 | 28 | — | 0580-boot.js |
| startupMark | 35908 | 8 | — | 0580-boot.js |
| startEngine | 35916 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
