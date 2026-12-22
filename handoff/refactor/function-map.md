# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,960、ページの関数の一番上の関数 1,570、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22321 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30086 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29128 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23694 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22065 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5051 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26991 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25115 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15888 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33519 | 202 | settings | 0520-settings.js |
| openPlot | 13057 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21151 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24333 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31795 | 191 | tools | 0480-tools-1.js |
| openWhole | 8669 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18474 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20145 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19236 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16111 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20943 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30823 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28729 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25422 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31553 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16676 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15633 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10891 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15388 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13734 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20617 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11039 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27221 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10402 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25595 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7823 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25723 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29002 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11917 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35588 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5028 | 3 | 2 | commit, commitWork |
| stopping | 5028 | 3 | 2 | commit, commitWork |
| skinTip | 35653 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5028 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11379 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11917 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34335 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26436 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33848 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1520 | 2 | 1 | showPreview |
| progEl | 2180 | 2 | 1 | progBand |
| previewTimer | 3070 | 2 | 1 | exprChanged |
| busyTimer | 5028 | 2 | 1 | commitWork |
| flashTimer | 5322 | 2 | 1 | flashRecorded |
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
| showReply | 3840 | 1 | — | 0090-elements-2.js |
| fitLines | 3843 | 27 | — | 0090-elements-2.js |
| mathResult | 3876 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4016 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4017 | 6 | — | 0090-elements-2.js |
| endsOpen | 4024 | 1 | — | 0090-elements-2.js |
| localMessage | 4025 | 13 | — | 0090-elements-2.js |
| sayable | 4046 | 1 | — | 0090-elements-2.js |
| POLE | 4047 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4048 | 1 | — | 0090-elements-2.js |
| typedCall | 4050 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4061 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4074 | 1 | — | 0100-giac-1.js |
| casKind | 4075 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4094 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4106 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4116 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4126 | 10 | — | 0100-giac-1.js |
| casHint | 4137 | 13 | — | 0100-giac-1.js |
| casLoad | 4153 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4157 | 9 | — | 0100-giac-1.js |
| casFailText | 4168 | 1 | — | 0100-giac-1.js |
| casPlain | 4175 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4176 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4181 | 6 | — | 0100-giac-1.js |
| casSame | 4189 | 5 | — | 0100-giac-1.js |
| casNum | 4210 | 6 | — | 0100-giac-1.js |
| casClose | 4218 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4223 | 1 | — | 0100-giac-1.js |
| listOf | 4224 | 1 | — | 0100-giac-1.js |
| casCheck | 4225 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4333 | 5 | — | 0100-giac-1.js |
| casDefinite | 4343 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4395 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4427 | 23 | — | 0100-giac-1.js |
| topSplit | 4451 | 9 | — | 0100-giac-1.js |
| casAngled | 4466 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4472 | 12 | — | 0100-giac-1.js |
| casTry | 4484 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4619 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4638 | 65 | — | 0100-giac-1.js |
| topArgs | 4704 | 10 | — | 0100-giac-1.js |
| engineForm | 4718 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4719 | 77 | — | 0100-giac-1.js |
| exactAgain | 4807 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4818 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4855 | 15 | — | 0100-giac-1.js |
| quantityName | 4870 | 1 | — | 0100-giac-1.js |
| dimText | 4872 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4884 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4889 | 25 | — | 0100-giac-1.js |
| showPreview | 4922 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4934 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4935 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4936 | 36 | — | 0100-giac-1.js |
| inchHint | 4975 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4986 | 1 | — | 0100-giac-1.js |
| symbolNote | 4989 | 20 | — | 0100-giac-1.js |
| inchNote | 5009 | 11 | — | 0100-giac-1.js |
| cutMessage | 5021 | 6 | — | 0100-giac-1.js |
| commit | 5039 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5051 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5316 | 1 | — | 0100-giac-1.js |
| keptStale | 5317 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5319 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5323 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5330 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5374 | 19 | — | 0100-giac-1.js |
| releaseKept | 5395 | 31 | kept | 0100-giac-1.js |
| keptCut | 5431 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5479 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5502 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5512 | 16 | — | 0100-giac-1.js |
| definitionMade | 5528 | 27 | — | 0100-giac-1.js |
| setInput | 5555 | 8 | — | 0100-giac-1.js |
| hasAns | 5569 | 1 | — | 0110-giac-2.js |
| ansResolved | 5570 | 13 | — | 0110-giac-2.js |
| ansAgain | 5588 | 22 | ansLater | 0110-giac-2.js |
| announce | 5633 | 7 | — | 0110-giac-2.js |
| formBoxes | 5666 | 1 | — | 0110-giac-2.js |
| cfRow | 5668 | 1 | — | 0110-giac-2.js |
| cfCol | 5669 | 1 | — | 0110-giac-2.js |
| cfOp | 5670 | 1 | — | 0110-giac-2.js |
| cfBig | 5671 | 1 | — | 0110-giac-2.js |
| cfT | 5672 | 1 | — | 0110-giac-2.js |
| cfLbl | 5673 | 1 | — | 0110-giac-2.js |
| textWidth | 5773 | 1 | — | 0110-giac-2.js |
| cfTeX | 5775 | 1 | — | 0110-giac-2.js |
| renderTeX | 5776 | 4 | — | 0110-giac-2.js |
| scanBox | 5784 | 11 | — | 0110-giac-2.js |
| boxText | 5796 | 5 | — | 0110-giac-2.js |
| isName | 5801 | 1 | — | 0110-giac-2.js |
| asUnknown | 5804 | 5 | — | 0110-giac-2.js |
| formUnknown | 5812 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5814 | 9 | — | 0110-giac-2.js |
| formVar | 5824 | 5 | — | 0110-giac-2.js |
| formValue | 5829 | 10 | — | 0110-giac-2.js |
| eqNames | 5840 | 4 | — | 0110-giac-2.js |
| countEq | 5844 | 1 | — | 0110-giac-2.js |
| formProblems | 5846 | 36 | — | 0110-giac-2.js |
| formMissing | 5883 | 9 | — | 0110-giac-2.js |
| openForm | 5893 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6016 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6078 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6102 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6152 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6156 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6191 | 7 | — | 0110-giac-2.js |
| showCellPos | 6198 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6203 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6241 | 1 | — | 0110-giac-2.js |
| buildEquations | 6242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6276 | 2 | — | 0110-giac-2.js |
| removeEquation | 6278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6289 | 6 | — | 0110-giac-2.js |
| eqSide | 6296 | 5 | — | 0110-giac-2.js |
| solveExpr | 6301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6315 | 4 | — | 0110-giac-2.js |
| closeForm | 6319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6331 | 4 | — | 0110-giac-2.js |
| focusBox | 6338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6347 | 11 | — | 0110-giac-2.js |
| formEnter | 6361 | 17 | — | 0110-giac-2.js |
| formChanged | 6378 | 66 | — | 0110-giac-2.js |
| revealResult | 6448 | 14 | — | 0110-giac-2.js |
| formInsert | 6463 | 17 | — | 0110-giac-2.js |
| formCalculate | 6480 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6513 | 8 | — | 0110-giac-2.js |
| formRestore | 6521 | 8 | — | 0110-giac-2.js |
| formRemember | 6530 | 19 | — | 0110-giac-2.js |
| keepDraft | 6552 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6557 | 5 | — | 0110-giac-2.js |
| formStep | 6563 | 14 | — | 0110-giac-2.js |
| formClear | 6577 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6588 | 23 | — | 0110-giac-2.js |
| matrixCells | 6612 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6622 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6635 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6652 | 11 | — | 0110-giac-2.js |
| pasteValue | 6665 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6673 | 10 | — | 0110-giac-2.js |
| pastedValues | 6684 | 12 | — | 0110-giac-2.js |
| pasteText | 6698 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6704 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6771 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6780 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6809 | 27 | — | 0110-giac-2.js |
| parseBlock | 6836 | 17 | — | 0110-giac-2.js |
| formPaste | 6853 | 42 | — | 0110-giac-2.js |
| splitTop | 6897 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6908 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6951 | 8 | — | 0110-giac-2.js |
| hasX | 6965 | 1 | — | 0110-giac-2.js |
| hasVar | 6966 | 1 | — | 0110-giac-2.js |
| r6 | 6967 | 1 | — | 0110-giac-2.js |
| eqVars | 6968 | 4 | — | 0110-giac-2.js |
| formGraphable | 6972 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6992 | 11 | — | 0110-giac-2.js |
| around | 7003 | 1 | — | 0110-giac-2.js |
| pairText | 7004 | 1 | — | 0110-giac-2.js |
| formGraph | 7005 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7089 | 11 | — | 0120-giac-3.js |
| plotSystem | 7101 | 15 | — | 0120-giac-3.js |
| matrixRows | 7127 | 15 | — | 0120-giac-3.js |
| graphRoute | 7142 | 32 | — | 0120-giac-3.js |
| graphOf | 7174 | 23 | — | 0120-giac-3.js |
| graphLabel | 7198 | 2 | — | 0120-giac-3.js |
| plottable | 7205 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7214 | 1 | — | 0120-giac-3.js |
| beforeClose | 7216 | 4 | — | 0120-giac-3.js |
| selectBox | 7222 | 17 | — | 0120-giac-3.js |
| firstPart | 7241 | 5 | — | 0120-giac-3.js |
| referenceParts | 7259 | 1 | — | 0120-giac-3.js |
| referenceText | 7260 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7261 | 1 | — | 0120-giac-3.js |
| lineRefs | 7263 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7264 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7286 | 16 | — | 0120-giac-3.js |
| rowValue | 7307 | 7 | — | 0120-giac-3.js |
| insertText | 7317 | 7 | — | 0120-giac-3.js |
| wrapValue | 7324 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7338 | 7 | — | 0120-giac-3.js |
| roundHowText | 7346 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7352 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7377 | 4 | — | 0120-giac-3.js |
| halfUlp | 7382 | 5 | — | 0120-giac-3.js |
| keptValue | 7394 | 7 | — | 0120-giac-3.js |
| applyUnc | 7403 | 10 | — | 0120-giac-3.js |
| settlePM | 7417 | 1 | — | 0120-giac-3.js |
| settleUnc | 7422 | 21 | — | 0120-giac-3.js |
| pmRight | 7461 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7462 | 1 | — | 0120-giac-3.js |
| lossKind | 7463 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7478 | 1 | — | 0120-giac-3.js |
| lossFound | 7481 | 17 | — | 0120-giac-3.js |
| settleLoss | 7500 | 31 | — | 0120-giac-3.js |
| lossPreview | 7533 | 6 | — | 0120-giac-3.js |
| decParts | 7541 | 6 | — | 0120-giac-3.js |
| sigDigits | 7548 | 1 | — | 0120-giac-3.js |
| roundSig | 7550 | 12 | — | 0120-giac-3.js |
| decAgree | 7563 | 7 | — | 0120-giac-3.js |
| curPrecision | 7571 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7575 | 1 | — | 0120-giac-3.js |
| ansBack | 7591 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7610 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7613 | 1 | — | 0120-giac-3.js |
| bigTried | 7614 | 1 | — | 0120-giac-3.js |
| hpGet | 7615 | 1 | — | 0120-giac-3.js |
| selUnc | 7619 | 5 | — | 0120-giac-3.js |
| lineUsable | 7625 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7627 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7631 | 5 | — | 0120-giac-3.js |
| refApprox | 7637 | 10 | — | 0120-giac-3.js |
| refineRefs | 7651 | 30 | — | 0120-giac-3.js |
| lineAgain | 7686 | 1 | — | 0120-giac-3.js |
| bigExact | 7687 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7729 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7741 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7747 | 4 | — | 0120-giac-3.js |
| insertResult | 7752 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7790 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7799 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7801 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7807 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7808 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7816 | 1 | — | 0120-giac-3.js |
| renderHistory | 7824 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7863 | 4 | — | 0120-giac-3.js |
| drawOlder | 7867 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7882 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7886 | 12 | — | 0120-giac-3.js |
| historyItem | 7899 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7962 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7988 | 16 | — | 0120-giac-3.js |
| oneItems | 8009 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8010 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8011 | 11 | — | 0120-giac-3.js |
| oneLines | 8022 | 14 | — | 0120-giac-3.js |
| edgeFade | 8038 | 6 | — | 0120-giac-3.js |
| fadeSel | 8048 | 1 | — | 0120-giac-3.js |
| fadesIn | 8049 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8062 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8071 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8097 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8148 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8149 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8157 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8191 | 89 | — | 0120-giac-3.js |
| functionOfX | 8283 | 8 | — | 0120-giac-3.js |
| outerParens | 8292 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8311 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8370 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8380 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8390 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8403 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8407 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8419 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8430 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8433 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8453 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8459 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8460 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8467 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8494 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8514 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8627 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8669 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8858 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8923 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8955 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8975 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10087 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10099 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10122 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10125 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10129 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10147 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10159 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10170 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10232 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10271 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10386 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10428 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10435 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10436 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10449 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10450 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10451 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10457 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10483 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10491 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10557 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10599 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10608 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10617 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10626 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10636 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10650 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10666 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10671 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10683 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10684 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10685 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10687 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10690 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10694 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10697 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10708 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10709 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10726 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10741 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10742 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10744 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10782 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10798 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10818 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10819 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10830 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10843 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10877 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10891 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11031 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11040 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11058 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11067 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11088 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11094 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11115 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11121 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11131 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11146 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11178 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11183 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11222 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11241 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11285 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11352 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11360 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11380 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11385 | 14 | — | 0160-examples.js |
| runStarter | 11399 | 6 | nextOpts | 0160-examples.js |
| useExample | 11547 | 5 | — | 0160-examples.js |
| openExamples | 11552 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11586 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11621 | 7 | — | 0170-catalogs.js |
| catName | 11665 | 1 | — | 0170-catalogs.js |
| openCatalog | 11784 | 73 | — | 0170-catalogs.js |
| catalogRow | 11857 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11890 | 11 | — | 0170-catalogs.js |
| useItem | 11901 | 5 | — | 0170-catalogs.js |
| unitText | 11943 | 5 | — | 0170-catalogs.js |
| loadSugData | 11948 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11955 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11983 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11999 | 15 | — | 0170-catalogs.js |
| unitsIn | 12016 | 14 | — | 0170-catalogs.js |
| unitNote | 12030 | 1 | — | 0170-catalogs.js |
| conversionChips | 12032 | 13 | — | 0170-catalogs.js |
| nameChips | 12047 | 40 | — | 0170-catalogs.js |
| unitCategory | 12088 | 4 | — | 0170-catalogs.js |
| showSuggest | 12092 | 11 | — | 0170-catalogs.js |
| applySuggest | 12104 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12125 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12165 | 62 | — | 0170-catalogs.js |
| argContext | 12232 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12250 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12285 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12313 | 1 | — | 0180-plot.js |
| topParts | 12315 | 12 | — | 0180-plot.js |
| topEquals | 12328 | 9 | — | 0180-plot.js |
| lineItems | 12340 | 28 | — | 0180-plot.js |
| equal2dKey | 12372 | 1 | — | 0180-plot.js |
| equal2dFor | 12373 | 9 | — | 0180-plot.js |
| plotItems | 12382 | 7 | — | 0180-plot.js |
| itemDefines | 12392 | 1 | — | 0180-plot.js |
| boxKind | 12406 | 1 | — | 0180-plot.js |
| tRange | 12408 | 1 | — | 0180-plot.js |
| sampleCurve | 12410 | 27 | — | 0180-plot.js |
| marchCells | 12439 | 48 | — | 0180-plot.js |
| gridAxis | 12487 | 1 | — | 0180-plot.js |
| computeImplicit | 12489 | 50 | — | 0180-plot.js |
| implicitWindow | 12540 | 8 | — | 0180-plot.js |
| shownExpr | 12551 | 1 | — | 0180-plot.js |
| setItems | 12552 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12592 | 1 | — | 0190-sliders.js |
| sliderLetters | 12594 | 13 | — | 0190-sliders.js |
| withSliders | 12608 | 4 | — | 0190-sliders.js |
| sliderOf | 12615 | 9 | — | 0190-sliders.js |
| sliderSet | 12624 | 5 | — | 0190-sliders.js |
| sliderNum | 12630 | 5 | — | 0190-sliders.js |
| sliderValues | 12635 | 5 | — | 0190-sliders.js |
| sliderShown | 12640 | 1 | — | 0190-sliders.js |
| sliderBox | 12643 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12769 | 22 | — | 0190-sliders.js |
| sliderGif | 12793 | 39 | — | 0190-sliders.js |
| frameWithBand | 12833 | 12 | — | 0190-sliders.js |
| closedCurve | 12847 | 6 | — | 0190-sliders.js |
| selfCrossings | 12859 | 35 | — | 0190-sliders.js |
| crossesItself | 12894 | 38 | — | 0190-sliders.js |
| overlapShare | 12935 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12971 | 1 | — | 0190-sliders.js |
| curveValue | 12972 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12986 | 23 | — | 0190-sliders.js |
| computeCurves | 13009 | 9 | — | 0190-sliders.js |
| curvesBox | 13019 | 8 | — | 0190-sliders.js |
| drawCurves | 13027 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13047 | 10 | — | 0190-sliders.js |
| openPlot | 13057 | 197 | — | 0190-sliders.js |
| openPlotWith | 13262 | 30 | — | 0190-sliders.js |
| askEngine | 13298 | 4 | — | 0190-sliders.js |
| numValue | 13306 | 4 | — | 0190-sliders.js |
| exactText | 13311 | 4 | — | 0190-sliders.js |
| applyPending | 13316 | 45 | — | 0190-sliders.js |
| compute | 13361 | 92 | — | 0190-sliders.js |
| autoView | 13453 | 50 | — | 0190-sliders.js |
| ctlRoom | 13504 | 4 | — | 0190-sliders.js |
| withoutRoom | 13509 | 5 | — | 0190-sliders.js |
| gifRoom | 13515 | 5 | — | 0190-sliders.js |
| niceStep | 13520 | 6 | — | 0190-sliders.js |
| engineNum | 13527 | 3 | — | 0190-sliders.js |
| fmt | 13531 | 7 | — | 0190-sliders.js |
| gridValues | 13540 | 8 | — | 0190-sliders.js |
| viewOk | 13549 | 4 | — | 0190-sliders.js |
| draw | 13553 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13664 | 27 | — | 0190-sliders.js |
| shortValue | 13693 | 10 | — | 0190-sliders.js |
| zoom | 13703 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13734 | 134 | — | 0190-sliders.js |
| showPoint | 13868 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13894 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13943 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13944 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13949 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13965 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13969 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13970 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13985 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14012 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14022 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14043 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14095 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14099 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14100 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14102 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14111 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14122 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14133 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14144 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14168 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14181 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14202 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14209 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14216 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14235 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14255 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14268 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14295 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14297 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14302 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14323 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14325 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14344 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14367 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14373 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14380 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14399 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14425 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14437 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14450 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14457 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14458 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14460 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14461 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14467 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14484 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14511 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14579 | 56 | — | 0230-area.js |
| syncAreaBox | 14636 | 8 | — | 0230-area.js |
| setAreaOpen | 14646 | 11 | — | 0230-area.js |
| revToggled | 14659 | 11 | — | 0230-area.js |
| revFailed | 14678 | 6 | — | 0230-area.js |
| revLit | 14684 | 1 | — | 0230-area.js |
| revTo3d | 14685 | 25 | — | 0230-area.js |
| revHint | 14712 | 5 | — | 0230-area.js |
| revReady | 14719 | 7 | — | 0230-area.js |
| buildShapes | 14730 | 27 | — | 0230-area.js |
| buildShapes2d | 14757 | 1 | — | 0230-area.js |
| drawShape2d | 14760 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14771 | 19 | — | 0230-area.js |
| areaG | 14790 | 1 | — | 0230-area.js |
| areaTyped | 14794 | 1 | — | 0230-area.js |
| areaPairChanged | 14795 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14862 | 16 | — | 0230-area.js |
| findCrossings | 14880 | 32 | — | 0230-area.js |
| niceNumber | 14914 | 14 | — | 0230-area.js |
| short | 14928 | 1 | — | 0230-area.js |
| numberPart | 14930 | 4 | — | 0230-area.js |
| splitRoots | 14935 | 8 | — | 0230-area.js |
| computeArea | 14946 | 10 | — | 0230-area.js |
| areaKey | 14957 | 4 | — | 0230-area.js |
| showAreaMode | 14961 | 7 | — | 0230-area.js |
| setAreaMode | 14968 | 11 | — | 0230-area.js |
| revealArea | 14980 | 9 | — | 0230-area.js |
| computeAreaOnly | 14990 | 72 | — | 0230-area.js |
| numberPartVec | 15062 | 1 | — | 0230-area.js |
| seriesY | 15065 | 11 | — | 0230-area.js |
| drawArea | 15076 | 88 | — | 0230-area.js |
| fmtK | 15165 | 5 | — | 0230-area.js |
| revState | 15171 | 4 | — | 0230-area.js |
| revUndoable | 15175 | 12 | — | 0230-area.js |
| revRestore | 15187 | 7 | — | 0230-area.js |
| revOpen | 15195 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15214 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15215 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15217 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15222 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15232 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15235 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15248 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15282 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15289 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15297 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15317 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15327 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15331 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15386 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15388 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15526 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15553 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15633 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15777 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15809 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15822 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15838 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15839 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15841 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15853 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15866 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15873 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15877 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15888 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16094 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16111 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16277 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16295 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16298 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16322 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16342 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16349 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16374 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16387 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16453 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16567 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16602 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16615 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16645 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16667 | 1 | — | 0260-volume.js |
| shapeTo3d | 16669 | 7 | — | 0260-volume.js |
| buildVolume3d | 16676 | 143 | — | 0260-volume.js |
| volumeAuto | 16821 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16833 | 6 | — | 0260-volume.js |
| drawSphere | 16841 | 25 | — | 0260-volume.js |
| clearVolume | 16867 | 8 | — | 0260-volume.js |
| setVolumeShade | 16877 | 15 | — | 0260-volume.js |
| solidNow | 16900 | 7 | — | 0260-volume.js |
| showSolidValues | 16907 | 17 | — | 0260-volume.js |
| solidRefresh | 16925 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16930 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16937 | 30 | — | 0260-volume.js |
| volumeSetup | 16968 | 10 | — | 0260-volume.js |
| realRegion | 16988 | 9 | — | 0260-volume.js |
| findRealRegion | 16997 | 58 | — | 0260-volume.js |
| signChanges | 17056 | 9 | — | 0260-volume.js |
| polar | 17065 | 1 | — | 0260-volume.js |
| regionExpr | 17068 | 6 | — | 0260-volume.js |
| regionNumeric | 17076 | 10 | — | 0260-volume.js |
| regionDigits | 17087 | 1 | — | 0260-volume.js |
| regionExact | 17093 | 1 | — | 0260-volume.js |
| regionIntegral | 17096 | 9 | — | 0260-volume.js |
| aboutValue | 17106 | 1 | — | 0260-volume.js |
| computeVolume | 17109 | 32 | — | 0260-volume.js |
| encOffer | 17144 | 9 | — | 0260-volume.js |
| computeSurface | 17155 | 64 | — | 0260-volume.js |
| encD | 17242 | 1 | — | 0260-volume.js |
| encGrid | 17244 | 5 | — | 0260-volume.js |
| encParts | 17250 | 22 | — | 0260-volume.js |
| encEdge | 17274 | 14 | — | 0260-volume.js |
| nearSimples | 17289 | 12 | — | 0260-volume.js |
| nearSimple | 17301 | 1 | — | 0260-volume.js |
| shiftSq | 17303 | 1 | — | 0260-volume.js |
| encValues | 17305 | 1 | — | 0260-volume.js |
| encRound | 17307 | 39 | — | 0260-volume.js |
| encRect | 17348 | 33 | — | 0260-volume.js |
| encSum | 17383 | 28 | — | 0260-volume.js |
| encNumeric | 17413 | 6 | — | 0260-volume.js |
| encText | 17420 | 12 | — | 0260-volume.js |
| encExpr | 17434 | 13 | — | 0260-volume.js |
| encIntegral | 17449 | 20 | — | 0260-volume.js |
| encRegion | 17472 | 34 | — | 0260-volume.js |
| computeEnclosed | 17507 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17597 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17598 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17612 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17629 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17631 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17730 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17802 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17819 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17819 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17821 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17828 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17843 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17851 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17857 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17891 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17901 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17913 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17997 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18003 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18021 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18094 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18096 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18105 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18130 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18161 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18227 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18247 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18260 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18271 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18272 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18278 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18328 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18329 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18335 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18359 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18368 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18399 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18406 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18409 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18416 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18434 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18438 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18461 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18468 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18473 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18474 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18654 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18667 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18717 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18725 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18741 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18775 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18793 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18794 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18801 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18807 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18819 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18824 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18839 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18858 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18879 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18929 | 10 | — | 0290-3d-plot-1.js |
| labText | 18940 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18943 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18944 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18955 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18970 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18975 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18994 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19009 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19038 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19040 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19042 | 1 | — | 0290-3d-plot-1.js |
| digits | 19044 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19054 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19058 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19065 | 29 | — | 0290-3d-plot-1.js |
| digText | 19095 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19104 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19106 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19108 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19112 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19124 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19204 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19213 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19229 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19236 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19405 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19432 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19461 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19482 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19494 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19507 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19520 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19580 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19583 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19612 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19690 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19721 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19763 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19809 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19816 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19822 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19831 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19836 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19842 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19843 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19844 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19848 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19849 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19850 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19858 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19910 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19934 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19991 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20021 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20052 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20076 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20083 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20138 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20145 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20356 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20375 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20418 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20421 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20422 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20424 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20428 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20434 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20549 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20597 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20617 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20752 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20765 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20822 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20943 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21108 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21151 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21351 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21372 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21374 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21385 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21404 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21435 | 1 | — | 0310-3d-plot-3.js |
| pp | 21437 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21440 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21447 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21457 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21464 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21502 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21542 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21550 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21557 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21587 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21589 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21596 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21613 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21627 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21702 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21817 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21887 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21916 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21969 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21994 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22053 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22065 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22317 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22321 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23104 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23117 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23138 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23169 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23389 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23390 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23392 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23401 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23402 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23404 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23407 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23408 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23414 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23425 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23426 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23439 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23472 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23484 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23504 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23527 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23551 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23572 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23587 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23607 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23632 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23642 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23665 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23694 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24218 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24224 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24226 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24245 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24303 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24307 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24313 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24321 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24333 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24535 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24538 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24541 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24542 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24543 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24569 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24576 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24588 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24597 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24617 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24640 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24646 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24650 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24669 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24707 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24751 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24785 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24787 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24788 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24794 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24796 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24808 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24821 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24833 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24844 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24863 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24876 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24898 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24905 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24917 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24922 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24967 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24995 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25010 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25047 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25115 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25326 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25351 | 14 | — | 0380-user-definitions.js |
| noteNames | 25366 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25382 | 26 | — | 0380-user-definitions.js |
| renameDef | 25412 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25421 | 1 | — | 0380-user-definitions.js |
| openDefs | 25422 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25569 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25577 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25596 | 9 | — | 0390-exchange-rates.js |
| openRates | 25605 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25639 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25649 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25650 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25659 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25670 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25680 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25724 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25744 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25755 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25768 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25781 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25782 | 28 | — | 0400-history-search-selection.js |
| selKey | 25815 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25816 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25840 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25865 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25873 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25901 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25909 | 12 | — | 0400-history-search-selection.js |
| selMore | 25921 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25994 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25999 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26011 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26012 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26028 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26037 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26062 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26087 | 12 | — | 0410-memory-keys.js |
| showMemory | 26099 | 6 | — | 0410-memory-keys.js |
| memOp | 26111 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26128 | 3 | — | 0410-memory-keys.js |
| memAdd | 26131 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26181 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26198 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26208 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26214 | 5 | — | 0420-what-is-new.js |
| closeNews | 26221 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26222 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26267 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26290 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26291 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26294 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26305 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26307 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26336 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26346 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26351 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26360 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26410 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26412 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26428 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26437 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26446 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26464 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26486 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26504 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26513 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26530 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26533 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26539 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26548 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26558 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26569 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26592 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26613 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26614 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26628 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26634 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26640 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26655 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26759 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26766 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26794 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26800 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26809 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26816 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26825 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26830 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26835 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26836 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26837 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26846 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26851 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26862 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26869 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26893 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26896 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26913 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26944 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26951 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26954 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26957 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26961 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26972 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26991 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27206 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27224 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27226 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27234 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27237 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27246 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27253 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27260 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27288 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27289 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27293 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27305 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27319 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27381 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27414 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27503 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27516 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27549 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27612 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27614 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27650 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27657 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27659 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27660 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27665 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27667 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27668 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27671 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27675 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27675 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27677 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27678 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27679 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27681 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27683 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27696 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27702 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27705 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27706 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27710 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27771 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27781 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27791 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27894 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27969 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28019 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28092 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28132 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28137 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28143 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28201 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28210 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28238 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28284 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28299 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28303 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28309 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28315 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28361 | 1 | — | 0450-conversion.js |
| fuelFrom | 28362 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28365 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28384 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28386 | 5 | — | 0460-statistics-1.js |
| statNum | 28392 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28407 | 5 | — | 0460-statistics-1.js |
| statVal | 28416 | 4 | — | 0460-statistics-1.js |
| statPlain | 28428 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28439 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28451 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28463 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28476 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28483 | 4 | — | 0460-statistics-1.js |
| statMedian | 28493 | 1 | — | 0460-statistics-1.js |
| statSum | 28497 | 5 | — | 0460-statistics-1.js |
| statOne | 28503 | 17 | — | 0460-statistics-1.js |
| allSame | 28523 | 1 | — | 0460-statistics-1.js |
| statLine | 28526 | 17 | — | 0460-statistics-1.js |
| statR2 | 28545 | 10 | — | 0460-statistics-1.js |
| statModels | 28556 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28675 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28685 | 14 | — | 0460-statistics-1.js |
| slipKey | 28727 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28729 | 155 | — | 0460-statistics-1.js |
| importDecode | 28899 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28916 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28937 | 7 | — | 0460-statistics-1.js |
| importParse | 28945 | 33 | — | 0460-statistics-1.js |
| importFailText | 28978 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28989 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29004 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29079 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29103 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29109 | 2 | — | 0460-statistics-1.js |
| noteWord | 29112 | 1 | — | 0460-statistics-1.js |
| noteUses | 29114 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29128 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29791 | 9 | — | 0460-statistics-1.js |
| DISTS | 29801 | 7 | — | 0460-statistics-1.js |
| distCheck | 29810 | 7 | — | 0460-statistics-1.js |
| distPdf | 29818 | 14 | — | 0460-statistics-1.js |
| distMoments | 29853 | 7 | — | 0470-statistics-2.js |
| distRange | 29860 | 8 | — | 0470-statistics-2.js |
| distExpr | 29874 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29891 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29934 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29962 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29978 | 8 | — | 0470-statistics-2.js |
| tickNum | 29986 | 1 | — | 0470-statistics-2.js |
| binStep | 29990 | 10 | — | 0470-statistics-2.js |
| statPoly | 30001 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30022 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30024 | 1 | — | 0470-statistics-2.js |
| statsNow | 30030 | 1 | — | 0470-statistics-2.js |
| statsWith | 30037 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30049 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30072 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30086 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30823 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31188 | 1 | — | 0480-tools-1.js |
| toolMatches | 31189 | 6 | — | 0480-tools-1.js |
| toolTexts | 31200 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31213 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31222 | 4 | — | 0480-tools-1.js |
| toolMoment | 31231 | 1 | — | 0480-tools-1.js |
| toolCopy | 31232 | 1 | — | 0480-tools-1.js |
| toolKeep | 31233 | 1 | — | 0480-tools-1.js |
| toolMemo | 31235 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31236 | 1 | — | 0480-tools-1.js |
| itApi | 31237 | 8 | — | 0480-tools-1.js |
| loadCAD | 31246 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31252 | 4 | — | 0480-tools-1.js |
| cadApi | 31256 | 12 | — | 0480-tools-1.js |
| openCAD | 31268 | 4 | — | 0480-tools-1.js |
| pickCad | 31274 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31299 | 8 | — | 0480-tools-1.js |
| cadArrived | 31307 | 26 | — | 0480-tools-1.js |
| loadAR | 31334 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31337 | 4 | — | 0480-tools-1.js |
| arApi | 31343 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31350 | 3 | — | 0480-tools-1.js |
| loadTech | 31356 | 4 | — | 0480-tools-1.js |
| jsonOf | 31360 | 1 | — | 0480-tools-1.js |
| techApi | 31361 | 23 | — | 0480-tools-1.js |
| openTech | 31384 | 3 | — | 0480-tools-1.js |
| addToolLine | 31389 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31402 | 1 | — | 0480-tools-1.js |
| itKindOf | 31407 | 15 | — | 0480-tools-1.js |
| itWork | 31422 | 4 | — | 0480-tools-1.js |
| itPreview | 31427 | 8 | — | 0480-tools-1.js |
| itCommit | 31436 | 8 | — | 0480-tools-1.js |
| updateItBand | 31447 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31463 | 3 | — | 0480-tools-1.js |
| useTool | 31466 | 11 | — | 0480-tools-1.js |
| toolRow | 31477 | 5 | — | 0480-tools-1.js |
| openTools | 31482 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31525 | 2 | — | 0480-tools-1.js |
| PV | 31528 | 23 | — | 0480-tools-1.js |
| PHYS | 31553 | 144 | — | 0480-tools-1.js |
| sigDigits | 31698 | 8 | — | 0480-tools-1.js |
| sigRound | 31708 | 13 | — | 0480-tools-1.js |
| unitShow | 31722 | 1 | — | 0480-tools-1.js |
| supNum | 31723 | 1 | — | 0480-tools-1.js |
| unitDim | 31726 | 8 | — | 0480-tools-1.js |
| physValue | 31736 | 11 | — | 0480-tools-1.js |
| physParse | 31748 | 6 | — | 0480-tools-1.js |
| physSolve | 31755 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31795 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31994 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31995 | 1 | — | 0480-tools-1.js |
| prRng | 31998 | 5 | — | 0480-tools-1.js |
| prGcd | 32003 | 1 | — | 0480-tools-1.js |
| prQ | 32004 | 1 | — | 0480-tools-1.js |
| prQtext | 32005 | 1 | — | 0480-tools-1.js |
| prPoly | 32008 | 9 | — | 0480-tools-1.js |
| prMake | 32018 | 75 | — | 0480-tools-1.js |
| prSteps | 32094 | 1 | — | 0480-tools-1.js |
| prAsk | 32095 | 6 | — | 0480-tools-1.js |
| prAnswer | 32102 | 8 | — | 0480-tools-1.js |
| prParts | 32111 | 7 | — | 0480-tools-1.js |
| prJudge | 32119 | 23 | — | 0480-tools-1.js |
| prHint | 32143 | 11 | — | 0480-tools-1.js |
| prRedo | 32154 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32155 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32156 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32160 | 2 | — | 0480-tools-1.js |
| prIsIT | 32162 | 1 | — | 0480-tools-1.js |
| prSub | 32163 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32164 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32165 | 76 | — | 0480-tools-1.js |
| prAskIT | 32241 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32267 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32279 | 18 | — | 0480-tools-1.js |
| prHintIT | 32298 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32326 | 32 | — | 0480-tools-1.js |
| itGoName | 32474 | 6 | — | 0490-tools-2.js |
| itGo | 32480 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32485 | 23 | — | 0490-tools-2.js |
| openITIndex | 32508 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32522 | 13 | — | 0490-tools-2.js |
| prPrint | 32535 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32545 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32655 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32739 | 1 | — | 0490-tools-2.js |
| cardOf | 32748 | 1 | — | 0490-tools-2.js |
| levelName | 32749 | 1 | — | 0490-tools-2.js |
| openLearn | 32750 | 30 | — | 0490-tools-2.js |
| cardGraph | 32781 | 34 | — | 0490-tools-2.js |
| cardExample | 32818 | 18 | — | 0490-tools-2.js |
| cardSection | 32836 | 1 | — | 0490-tools-2.js |
| symLearned | 32853 | 1 | — | 0490-tools-2.js |
| symDictInto | 32854 | 26 | — | 0490-tools-2.js |
| symExample | 32882 | 5 | — | 0490-tools-2.js |
| symSlider | 32888 | 25 | — | 0490-tools-2.js |
| openSymCard | 32914 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32941 | 33 | — | 0490-tools-2.js |
| openCard | 32975 | 34 | — | 0490-tools-2.js |
| autoArgs | 33010 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33020 | 27 | — | 0490-tools-2.js |
| keyWhere | 33051 | 8 | — | 0490-tools-2.js |
| howShown | 33059 | 1 | — | 0490-tools-2.js |
| howGo | 33060 | 1 | — | 0490-tools-2.js |
| howRow | 33061 | 9 | — | 0490-tools-2.js |
| cardForLine | 33071 | 24 | — | 0490-tools-2.js |
| cardKeys | 33096 | 1 | — | 0490-tools-2.js |
| cardHow | 33101 | 7 | — | 0490-tools-2.js |
| lsE | 33109 | 1 | — | 0490-tools-2.js |
| lsS | 33110 | 1 | — | 0490-tools-2.js |
| lessonFill | 33121 | 10 | — | 0490-tools-2.js |
| prHow | 33132 | 1 | — | 0490-tools-2.js |
| unitSheet | 33135 | 10 | — | 0490-tools-2.js |
| newestLine | 33148 | 1 | — | 0490-tools-2.js |
| openToolId | 33149 | 1 | — | 0490-tools-2.js |
| open3dTry | 33150 | 7 | — | 0490-tools-2.js |
| needLine | 33157 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33158 | 36 | — | 0490-tools-2.js |
| openAppCard | 33194 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33213 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33218 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33226 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33238 | 8 | — | 0500-lists.js |
| openLists | 33246 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33256 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33315 | 2 | — | 0510-result-actions.js |
| copyActs | 33317 | 1 | — | 0510-result-actions.js |
| valueSheet | 33318 | 6 | — | 0510-result-actions.js |
| resultSheet | 33326 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33340 | 7 | — | 0510-result-actions.js |
| keepResult | 33352 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33519 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33721 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33757 | 10 | — | 0520-settings.js |
| fitBar | 33773 | 8 | — | 0520-settings.js |
| fitEntry | 33791 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33807 | 10 | — | 0520-settings.js |
| precisionSheet | 33818 | 14 | — | 0520-settings.js |
| cycle | 33832 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33858 | 5 | — | 0530-about.js |
| shareApp | 33864 | 6 | — | 0530-about.js |
| sendFeedback | 33872 | 9 | — | 0530-about.js |
| openAbout | 33881 | 51 | — | 0530-about.js |
| loadLicenses | 33933 | 10 | — | 0530-about.js |
| openLicenses | 33943 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33973 | 1 | — | 0540-pro.js |
| proPrompt | 33979 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34016 | 5 | — | 0540-pro.js |
| openTerms | 34024 | 1 | — | 0540-pro.js |
| cautionLine | 34030 | 4 | — | 0540-pro.js |
| joinSentences | 34035 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34040 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34052 | 1 | — | 0540-pro.js |
| PRO_LINE | 34054 | 24 | — | 0540-pro.js |
| PRO_INFO | 34079 | 32 | — | 0540-pro.js |
| proFeatures | 34115 | 7 | — | 0540-pro.js |
| proIco | 34145 | 6 | — | 0540-pro.js |
| freeFeatures | 34152 | 6 | — | 0540-pro.js |
| openPro | 34158 | 7 | — | 0540-pro.js |
| proStrip | 34169 | 18 | — | 0540-pro.js |
| fillPro | 34187 | 78 | — | 0540-pro.js |
| buyPro | 34265 | 4 | — | 0540-pro.js |
| restorePro | 34269 | 5 | — | 0540-pro.js |
| proChanged | 34275 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34291 | 30 | — | 0550-export.js |
| plainNumber | 34326 | 4 | — | 0550-export.js |
| clearHistImport | 34338 | 4 | histImport | 0550-export.js |
| importHistory | 34342 | 6 | histImport | 0550-export.js |
| csvContext | 34363 | 6 | — | 0550-export.js |
| readContext | 34369 | 13 | — | 0550-export.js |
| mapSnapshot | 34382 | 1 | — | 0550-export.js |
| fitFormOk | 34387 | 1 | — | 0550-export.js |
| histArith | 34393 | 28 | — | 0550-export.js |
| histValueOk | 34421 | 1 | — | 0550-export.js |
| histDec | 34429 | 1 | — | 0550-export.js |
| histKindCell | 34437 | 1 | — | 0550-export.js |
| histValueCell | 34444 | 1 | — | 0550-export.js |
| histSolFits | 34447 | 9 | — | 0550-export.js |
| histValueFits | 34459 | 21 | — | 0550-export.js |
| histToolFromFile | 34484 | 15 | — | 0550-export.js |
| histKeyExpr | 34500 | 1 | — | 0550-export.js |
| histFromComma | 34502 | 7 | — | 0550-export.js |
| histFromFile | 34513 | 6 | — | 0550-export.js |
| histExprFromFile | 34522 | 4 | — | 0550-export.js |
| histMinute | 34528 | 1 | — | 0550-export.js |
| histFileSame | 34541 | 23 | — | 0550-export.js |
| histAnswerKey | 34567 | 6 | — | 0550-export.js |
| histSameLine | 34576 | 2 | — | 0550-export.js |
| renumberRead | 34582 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34597 | 6 | — | 0550-export.js |
| parseHistoryFile | 34604 | 91 | — | 0550-export.js |
| histCsvKey | 34720 | 1 | — | 0550-export.js |
| readHistoryFile | 34729 | 85 | histPinned | 0550-export.js |
| historyFileText | 34818 | 1 | — | 0550-export.js |
| exportHistory | 34821 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34852 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34857 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34865 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34875 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34881 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34890 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34908 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34938 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34961 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34968 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35003 | 7 | — | 0570-back-pause.js |
| resetKeys | 35014 | 5 | — | 0570-back-pause.js |
| resetSheet | 35019 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35044 | 12 | — | 0570-back-pause.js |
| undoReady | 35058 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35062 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35064 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35067 | 7 | — | 0570-back-pause.js |
| resetAll | 35074 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35104 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35110 | 10 | — | 0570-back-pause.js |
| resetUndo | 35120 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35180 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35189 | 4 | — | 0570-back-pause.js |
| plainObj | 35193 | 1 | — | 0570-back-pause.js |
| keptInner | 35195 | 1 | — | 0570-back-pause.js |
| nameOk | 35197 | 1 | — | 0570-back-pause.js |
| textOk | 35198 | 1 | — | 0570-back-pause.js |
| defVarOk | 35199 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35200 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35203 | 2 | — | 0570-back-pause.js |
| backupValue | 35206 | 53 | — | 0570-back-pause.js |
| backupCheck | 35262 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35311 | 4 | — | 0570-back-pause.js |
| utf8Size | 35336 | 10 | — | 0570-back-pause.js |
| megabytes | 35346 | 1 | — | 0570-back-pause.js |
| groupedInt | 35347 | 1 | — | 0570-back-pause.js |
| backupOver | 35349 | 35 | — | 0570-back-pause.js |
| backupData | 35385 | 23 | — | 0570-back-pause.js |
| backupExport | 35408 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35445 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35459 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35477 | 13 | — | 0570-back-pause.js |
| backupArrived | 35491 | 7 | — | 0570-back-pause.js |
| backupSheet | 35499 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35529 | 12 | — | 0570-back-pause.js |
| backupApply | 35541 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35589 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35590 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35623 | 3 | — | 0580-boot.js |
| activeSkin | 35626 | 1 | — | 0580-boot.js |
| skinFace | 35628 | 6 | — | 0580-boot.js |
| openSettingAt | 35635 | 8 | — | 0580-boot.js |
| openThemes | 35644 | 5 | — | 0580-boot.js |
| closeSkinTip | 35654 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35655 | 21 | skinTip | 0580-boot.js |
| tellBars | 35679 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35689 | 7 | — | 0580-boot.js |
| addKeyHint | 35697 | 4 | — | 0580-boot.js |
| syncKeyHints | 35701 | 6 | — | 0580-boot.js |
| fitKeyHints | 35709 | 13 | — | 0580-boot.js |
| applyTheme | 35723 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35754 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35778 | 20 | — | 0580-boot.js |
| chooseLanguage | 35801 | 5 | — | 0580-boot.js |
| langAutoLabel | 35807 | 5 | — | 0580-boot.js |
| langAutoNote | 35812 | 1 | — | 0580-boot.js |
| setLanguage | 35813 | 25 | — | 0580-boot.js |
| boot | 35862 | 28 | — | 0580-boot.js |
| startupMark | 35895 | 8 | — | 0580-boot.js |
| startEngine | 35903 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
