# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,020、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22381 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30146 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29188 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23754 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22125 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5050 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27051 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25175 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15948 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33579 | 202 | settings | 0520-settings.js |
| openPlot | 13117 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21211 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24393 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31855 | 191 | tools | 0480-tools-1.js |
| openWhole | 8668 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18534 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20205 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19296 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16171 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21003 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30883 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28789 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10937 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25482 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31613 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16736 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15693 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15448 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13794 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20677 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11099 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27281 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10401 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25655 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7817 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25783 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29062 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11977 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35648 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5027 | 3 | 2 | commit, commitWork |
| stopping | 5027 | 3 | 2 | commit, commitWork |
| skinTip | 35713 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5027 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11439 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11977 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34395 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 45 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3070 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2052 | 6 | 1 | foldKeys |
| dualKeys | 2008 | 5 | 1 | applyDualKeys |
| histTouching | 1535 | 4 | 1 | histTouchEnd |
| rpnKeys | 1961 | 4 | 1 | buildKeypad |
| digitsSeen | 26496 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33908 | 3 | 1 | startEngine |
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
| keepWithOpts | 8413 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8425 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8428 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8448 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8454 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8455 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8462 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8489 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8509 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8622 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8668 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8857 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8922 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8954 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8974 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10086 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10098 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10121 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10124 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10128 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10146 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10158 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10169 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10231 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10270 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10385 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10427 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10434 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10435 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10448 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10449 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10450 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10456 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10482 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10490 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10556 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10598 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10607 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10616 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10625 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10635 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10649 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10665 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10670 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10682 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10683 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10684 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10686 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10689 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10696 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10708 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10709 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10711 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10720 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10723 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10734 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10735 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10752 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10767 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10768 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10770 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10817 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10835 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10843 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10864 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10865 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10876 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10889 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10923 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10937 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11091 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11100 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11118 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11127 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11148 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11154 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11175 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11181 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11191 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11206 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11238 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11243 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11282 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11301 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11345 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11412 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11420 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11440 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11445 | 14 | — | 0160-examples.js |
| runStarter | 11459 | 6 | nextOpts | 0160-examples.js |
| useExample | 11607 | 5 | — | 0160-examples.js |
| openExamples | 11612 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11646 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11681 | 7 | — | 0170-catalogs.js |
| catName | 11725 | 1 | — | 0170-catalogs.js |
| openCatalog | 11844 | 73 | — | 0170-catalogs.js |
| catalogRow | 11917 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11950 | 11 | — | 0170-catalogs.js |
| useItem | 11961 | 5 | — | 0170-catalogs.js |
| unitText | 12003 | 5 | — | 0170-catalogs.js |
| loadSugData | 12008 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12015 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12043 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12059 | 15 | — | 0170-catalogs.js |
| unitsIn | 12076 | 14 | — | 0170-catalogs.js |
| unitNote | 12090 | 1 | — | 0170-catalogs.js |
| conversionChips | 12092 | 13 | — | 0170-catalogs.js |
| nameChips | 12107 | 40 | — | 0170-catalogs.js |
| unitCategory | 12148 | 4 | — | 0170-catalogs.js |
| showSuggest | 12152 | 11 | — | 0170-catalogs.js |
| applySuggest | 12164 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12185 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12225 | 62 | — | 0170-catalogs.js |
| argContext | 12292 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12310 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12345 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12373 | 1 | — | 0180-plot.js |
| topParts | 12375 | 12 | — | 0180-plot.js |
| topEquals | 12388 | 9 | — | 0180-plot.js |
| lineItems | 12400 | 28 | — | 0180-plot.js |
| equal2dKey | 12432 | 1 | — | 0180-plot.js |
| equal2dFor | 12433 | 9 | — | 0180-plot.js |
| plotItems | 12442 | 7 | — | 0180-plot.js |
| itemDefines | 12452 | 1 | — | 0180-plot.js |
| boxKind | 12466 | 1 | — | 0180-plot.js |
| tRange | 12468 | 1 | — | 0180-plot.js |
| sampleCurve | 12470 | 27 | — | 0180-plot.js |
| marchCells | 12499 | 48 | — | 0180-plot.js |
| gridAxis | 12547 | 1 | — | 0180-plot.js |
| computeImplicit | 12549 | 50 | — | 0180-plot.js |
| implicitWindow | 12600 | 8 | — | 0180-plot.js |
| shownExpr | 12611 | 1 | — | 0180-plot.js |
| setItems | 12612 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12652 | 1 | — | 0190-sliders.js |
| sliderLetters | 12654 | 13 | — | 0190-sliders.js |
| withSliders | 12668 | 4 | — | 0190-sliders.js |
| sliderOf | 12675 | 9 | — | 0190-sliders.js |
| sliderSet | 12684 | 5 | — | 0190-sliders.js |
| sliderNum | 12690 | 5 | — | 0190-sliders.js |
| sliderValues | 12695 | 5 | — | 0190-sliders.js |
| sliderShown | 12700 | 1 | — | 0190-sliders.js |
| sliderBox | 12703 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12829 | 22 | — | 0190-sliders.js |
| sliderGif | 12853 | 39 | — | 0190-sliders.js |
| frameWithBand | 12893 | 12 | — | 0190-sliders.js |
| closedCurve | 12907 | 6 | — | 0190-sliders.js |
| selfCrossings | 12919 | 35 | — | 0190-sliders.js |
| crossesItself | 12954 | 38 | — | 0190-sliders.js |
| overlapShare | 12995 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13031 | 1 | — | 0190-sliders.js |
| curveValue | 13032 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13046 | 23 | — | 0190-sliders.js |
| computeCurves | 13069 | 9 | — | 0190-sliders.js |
| curvesBox | 13079 | 8 | — | 0190-sliders.js |
| drawCurves | 13087 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13107 | 10 | — | 0190-sliders.js |
| openPlot | 13117 | 197 | — | 0190-sliders.js |
| openPlotWith | 13322 | 30 | — | 0190-sliders.js |
| askEngine | 13358 | 4 | — | 0190-sliders.js |
| numValue | 13366 | 4 | — | 0190-sliders.js |
| exactText | 13371 | 4 | — | 0190-sliders.js |
| applyPending | 13376 | 45 | — | 0190-sliders.js |
| compute | 13421 | 92 | — | 0190-sliders.js |
| autoView | 13513 | 50 | — | 0190-sliders.js |
| ctlRoom | 13564 | 4 | — | 0190-sliders.js |
| withoutRoom | 13569 | 5 | — | 0190-sliders.js |
| gifRoom | 13575 | 5 | — | 0190-sliders.js |
| niceStep | 13580 | 6 | — | 0190-sliders.js |
| engineNum | 13587 | 3 | — | 0190-sliders.js |
| fmt | 13591 | 7 | — | 0190-sliders.js |
| gridValues | 13600 | 8 | — | 0190-sliders.js |
| viewOk | 13609 | 4 | — | 0190-sliders.js |
| draw | 13613 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13724 | 27 | — | 0190-sliders.js |
| shortValue | 13753 | 10 | — | 0190-sliders.js |
| zoom | 13763 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13794 | 134 | — | 0190-sliders.js |
| showPoint | 13928 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13954 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14003 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14004 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14009 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14025 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14029 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14030 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14045 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14072 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14082 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14103 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14155 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14162 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14171 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14182 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14193 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14204 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14228 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14241 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14262 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14269 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14276 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14295 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14315 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14328 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14355 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14357 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14362 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14385 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14404 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14427 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14433 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14440 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14459 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14485 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14497 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14510 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14517 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14518 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14520 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14521 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14527 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14544 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14571 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14639 | 56 | — | 0230-area.js |
| syncAreaBox | 14696 | 8 | — | 0230-area.js |
| setAreaOpen | 14706 | 11 | — | 0230-area.js |
| revToggled | 14719 | 11 | — | 0230-area.js |
| revFailed | 14738 | 6 | — | 0230-area.js |
| revLit | 14744 | 1 | — | 0230-area.js |
| revTo3d | 14745 | 25 | — | 0230-area.js |
| revHint | 14772 | 5 | — | 0230-area.js |
| revReady | 14779 | 7 | — | 0230-area.js |
| buildShapes | 14790 | 27 | — | 0230-area.js |
| buildShapes2d | 14817 | 1 | — | 0230-area.js |
| drawShape2d | 14820 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14831 | 19 | — | 0230-area.js |
| areaG | 14850 | 1 | — | 0230-area.js |
| areaTyped | 14854 | 1 | — | 0230-area.js |
| areaPairChanged | 14855 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14922 | 16 | — | 0230-area.js |
| findCrossings | 14940 | 32 | — | 0230-area.js |
| niceNumber | 14974 | 14 | — | 0230-area.js |
| short | 14988 | 1 | — | 0230-area.js |
| numberPart | 14990 | 4 | — | 0230-area.js |
| splitRoots | 14995 | 8 | — | 0230-area.js |
| computeArea | 15006 | 10 | — | 0230-area.js |
| areaKey | 15017 | 4 | — | 0230-area.js |
| showAreaMode | 15021 | 7 | — | 0230-area.js |
| setAreaMode | 15028 | 11 | — | 0230-area.js |
| revealArea | 15040 | 9 | — | 0230-area.js |
| computeAreaOnly | 15050 | 72 | — | 0230-area.js |
| numberPartVec | 15122 | 1 | — | 0230-area.js |
| seriesY | 15125 | 11 | — | 0230-area.js |
| drawArea | 15136 | 88 | — | 0230-area.js |
| fmtK | 15225 | 5 | — | 0230-area.js |
| revState | 15231 | 4 | — | 0230-area.js |
| revUndoable | 15235 | 12 | — | 0230-area.js |
| revRestore | 15247 | 7 | — | 0230-area.js |
| revOpen | 15255 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15274 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15275 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15277 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15282 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15292 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15295 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15308 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15342 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15349 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15357 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15377 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15387 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15391 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15446 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15448 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15586 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15613 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15693 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15837 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15869 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15882 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15898 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15899 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15901 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15913 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15926 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15933 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15937 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15948 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16154 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16171 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16337 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16355 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16358 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16382 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16402 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16409 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16434 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16447 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16513 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16627 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16662 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16675 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16705 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16727 | 1 | — | 0260-volume.js |
| shapeTo3d | 16729 | 7 | — | 0260-volume.js |
| buildVolume3d | 16736 | 143 | — | 0260-volume.js |
| volumeAuto | 16881 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16893 | 6 | — | 0260-volume.js |
| drawSphere | 16901 | 25 | — | 0260-volume.js |
| clearVolume | 16927 | 8 | — | 0260-volume.js |
| setVolumeShade | 16937 | 15 | — | 0260-volume.js |
| solidNow | 16960 | 7 | — | 0260-volume.js |
| showSolidValues | 16967 | 17 | — | 0260-volume.js |
| solidRefresh | 16985 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16990 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16997 | 30 | — | 0260-volume.js |
| volumeSetup | 17028 | 10 | — | 0260-volume.js |
| realRegion | 17048 | 9 | — | 0260-volume.js |
| findRealRegion | 17057 | 58 | — | 0260-volume.js |
| signChanges | 17116 | 9 | — | 0260-volume.js |
| polar | 17125 | 1 | — | 0260-volume.js |
| regionExpr | 17128 | 6 | — | 0260-volume.js |
| regionNumeric | 17136 | 10 | — | 0260-volume.js |
| regionDigits | 17147 | 1 | — | 0260-volume.js |
| regionExact | 17153 | 1 | — | 0260-volume.js |
| regionIntegral | 17156 | 9 | — | 0260-volume.js |
| aboutValue | 17166 | 1 | — | 0260-volume.js |
| computeVolume | 17169 | 32 | — | 0260-volume.js |
| encOffer | 17204 | 9 | — | 0260-volume.js |
| computeSurface | 17215 | 64 | — | 0260-volume.js |
| encD | 17302 | 1 | — | 0260-volume.js |
| encGrid | 17304 | 5 | — | 0260-volume.js |
| encParts | 17310 | 22 | — | 0260-volume.js |
| encEdge | 17334 | 14 | — | 0260-volume.js |
| nearSimples | 17349 | 12 | — | 0260-volume.js |
| nearSimple | 17361 | 1 | — | 0260-volume.js |
| shiftSq | 17363 | 1 | — | 0260-volume.js |
| encValues | 17365 | 1 | — | 0260-volume.js |
| encRound | 17367 | 39 | — | 0260-volume.js |
| encRect | 17408 | 33 | — | 0260-volume.js |
| encSum | 17443 | 28 | — | 0260-volume.js |
| encNumeric | 17473 | 6 | — | 0260-volume.js |
| encText | 17480 | 12 | — | 0260-volume.js |
| encExpr | 17494 | 13 | — | 0260-volume.js |
| encIntegral | 17509 | 20 | — | 0260-volume.js |
| encRegion | 17532 | 34 | — | 0260-volume.js |
| computeEnclosed | 17567 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17657 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17658 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17672 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17689 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17691 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17790 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17862 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17879 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17879 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17881 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17888 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17903 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17911 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17917 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17951 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17961 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17973 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18057 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18063 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18081 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18154 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18156 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18165 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18190 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18221 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18287 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18307 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18320 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18331 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18332 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18338 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18388 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18389 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18395 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18419 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18428 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18459 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18466 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18469 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18476 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18494 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18498 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18521 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18528 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18533 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18534 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18714 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18727 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18777 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18785 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18801 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18835 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18853 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18854 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18861 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18867 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18879 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18884 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18899 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18918 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18939 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18989 | 10 | — | 0290-3d-plot-1.js |
| labText | 19000 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19003 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19004 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19015 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19030 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19035 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19054 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19069 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19098 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19100 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19102 | 1 | — | 0290-3d-plot-1.js |
| digits | 19104 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19114 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19118 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19125 | 29 | — | 0290-3d-plot-1.js |
| digText | 19155 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19164 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19166 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19168 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19172 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19184 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19264 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19273 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19289 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19296 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19465 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19492 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19521 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19542 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19554 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19567 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19580 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19640 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19643 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19672 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19750 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19781 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19823 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19869 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19876 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19882 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19891 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19896 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19902 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19903 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19904 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19908 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19909 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19910 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19918 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19970 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19994 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20051 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20081 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20112 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20136 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20143 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20198 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20205 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20416 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20435 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20478 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20481 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20482 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20484 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20488 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20494 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20609 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20657 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20677 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20812 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20825 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20882 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21003 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21168 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21211 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21411 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21432 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21434 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21445 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21464 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21495 | 1 | — | 0310-3d-plot-3.js |
| pp | 21497 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21500 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21507 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21517 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21524 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21562 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21602 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21610 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21617 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21647 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21649 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21656 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21673 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21687 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21762 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21877 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21947 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21976 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22029 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22054 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22113 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22125 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22377 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22381 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23164 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23177 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23198 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23229 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23449 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23450 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23452 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23461 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23462 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23464 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23467 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23468 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23474 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23485 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23486 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23499 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23532 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23544 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23564 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23587 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23611 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23632 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23647 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23667 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23692 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23702 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23725 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23754 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24278 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24284 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24286 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24305 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24363 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24367 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24373 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24381 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24393 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24595 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24598 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24601 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24602 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24603 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24629 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24636 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24648 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24657 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24677 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24700 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24706 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24710 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24729 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24767 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24811 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24845 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24847 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24848 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24854 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24856 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24868 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24881 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24893 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24904 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24923 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24936 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24958 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24965 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24977 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24982 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25027 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25055 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25070 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25107 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25175 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25386 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25411 | 14 | — | 0380-user-definitions.js |
| noteNames | 25426 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25442 | 26 | — | 0380-user-definitions.js |
| renameDef | 25472 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25481 | 1 | — | 0380-user-definitions.js |
| openDefs | 25482 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25629 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25637 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25656 | 9 | — | 0390-exchange-rates.js |
| openRates | 25665 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25699 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25709 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25710 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25719 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25730 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25740 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25784 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25804 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25815 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25828 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25841 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25842 | 28 | — | 0400-history-search-selection.js |
| selKey | 25875 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25876 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25900 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25925 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25933 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25961 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25969 | 12 | — | 0400-history-search-selection.js |
| selMore | 25981 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26054 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26059 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26071 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26072 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26088 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26097 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26122 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26147 | 12 | — | 0410-memory-keys.js |
| showMemory | 26159 | 6 | — | 0410-memory-keys.js |
| memOp | 26171 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26188 | 3 | — | 0410-memory-keys.js |
| memAdd | 26191 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26241 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26258 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26268 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26274 | 5 | — | 0420-what-is-new.js |
| closeNews | 26281 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26282 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26327 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26350 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26351 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26354 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26365 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26367 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26396 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26406 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26411 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26420 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26470 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26472 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26488 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26497 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26506 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26524 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26546 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26564 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26573 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26590 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26593 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26599 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26608 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26618 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26629 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26652 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26673 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26674 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26688 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26694 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26700 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26715 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26819 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26826 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26854 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26860 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26869 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26876 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26885 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26890 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26895 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26896 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26897 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26906 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26911 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26922 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26929 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26953 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26956 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26973 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27004 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27011 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27014 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27017 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27021 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27032 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27051 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27266 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27284 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27286 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27294 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27297 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27306 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27313 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27320 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27348 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27349 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27353 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27365 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27379 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27441 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27474 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27563 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27576 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27609 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27672 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27674 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27710 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27717 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27719 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27722 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27722 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27727 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27728 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27735 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27735 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27743 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27756 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27762 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27766 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27770 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27831 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27841 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27851 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27954 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28029 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28079 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28152 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28192 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28197 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28203 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28261 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28270 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28298 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28344 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28359 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28363 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28369 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28375 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28421 | 1 | — | 0450-conversion.js |
| fuelFrom | 28422 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28425 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28444 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28446 | 5 | — | 0460-statistics-1.js |
| statNum | 28452 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28467 | 5 | — | 0460-statistics-1.js |
| statVal | 28476 | 4 | — | 0460-statistics-1.js |
| statPlain | 28488 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28499 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28511 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28523 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28536 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28543 | 4 | — | 0460-statistics-1.js |
| statMedian | 28553 | 1 | — | 0460-statistics-1.js |
| statSum | 28557 | 5 | — | 0460-statistics-1.js |
| statOne | 28563 | 17 | — | 0460-statistics-1.js |
| allSame | 28583 | 1 | — | 0460-statistics-1.js |
| statLine | 28586 | 17 | — | 0460-statistics-1.js |
| statR2 | 28605 | 10 | — | 0460-statistics-1.js |
| statModels | 28616 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28735 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28745 | 14 | — | 0460-statistics-1.js |
| slipKey | 28787 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28789 | 155 | — | 0460-statistics-1.js |
| importDecode | 28959 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28976 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28997 | 7 | — | 0460-statistics-1.js |
| importParse | 29005 | 33 | — | 0460-statistics-1.js |
| importFailText | 29038 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29049 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29064 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29139 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29163 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29169 | 2 | — | 0460-statistics-1.js |
| noteWord | 29172 | 1 | — | 0460-statistics-1.js |
| noteUses | 29174 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29188 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29851 | 9 | — | 0460-statistics-1.js |
| DISTS | 29861 | 7 | — | 0460-statistics-1.js |
| distCheck | 29870 | 7 | — | 0460-statistics-1.js |
| distPdf | 29878 | 14 | — | 0460-statistics-1.js |
| distMoments | 29913 | 7 | — | 0470-statistics-2.js |
| distRange | 29920 | 8 | — | 0470-statistics-2.js |
| distExpr | 29934 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29951 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29994 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30022 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30038 | 8 | — | 0470-statistics-2.js |
| tickNum | 30046 | 1 | — | 0470-statistics-2.js |
| binStep | 30050 | 10 | — | 0470-statistics-2.js |
| statPoly | 30061 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30082 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30084 | 1 | — | 0470-statistics-2.js |
| statsNow | 30090 | 1 | — | 0470-statistics-2.js |
| statsWith | 30097 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30109 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30132 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30146 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30883 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31248 | 1 | — | 0480-tools-1.js |
| toolMatches | 31249 | 6 | — | 0480-tools-1.js |
| toolTexts | 31260 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31273 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31282 | 4 | — | 0480-tools-1.js |
| toolMoment | 31291 | 1 | — | 0480-tools-1.js |
| toolCopy | 31292 | 1 | — | 0480-tools-1.js |
| toolKeep | 31293 | 1 | — | 0480-tools-1.js |
| toolMemo | 31295 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31296 | 1 | — | 0480-tools-1.js |
| itApi | 31297 | 8 | — | 0480-tools-1.js |
| loadCAD | 31306 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31312 | 4 | — | 0480-tools-1.js |
| cadApi | 31316 | 12 | — | 0480-tools-1.js |
| openCAD | 31328 | 4 | — | 0480-tools-1.js |
| pickCad | 31334 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31359 | 8 | — | 0480-tools-1.js |
| cadArrived | 31367 | 26 | — | 0480-tools-1.js |
| loadAR | 31394 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31397 | 4 | — | 0480-tools-1.js |
| arApi | 31403 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31410 | 3 | — | 0480-tools-1.js |
| loadTech | 31416 | 4 | — | 0480-tools-1.js |
| jsonOf | 31420 | 1 | — | 0480-tools-1.js |
| techApi | 31421 | 23 | — | 0480-tools-1.js |
| openTech | 31444 | 3 | — | 0480-tools-1.js |
| addToolLine | 31449 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31462 | 1 | — | 0480-tools-1.js |
| itKindOf | 31467 | 15 | — | 0480-tools-1.js |
| itWork | 31482 | 4 | — | 0480-tools-1.js |
| itPreview | 31487 | 8 | — | 0480-tools-1.js |
| itCommit | 31496 | 8 | — | 0480-tools-1.js |
| updateItBand | 31507 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31523 | 3 | — | 0480-tools-1.js |
| useTool | 31526 | 11 | — | 0480-tools-1.js |
| toolRow | 31537 | 5 | — | 0480-tools-1.js |
| openTools | 31542 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31585 | 2 | — | 0480-tools-1.js |
| PV | 31588 | 23 | — | 0480-tools-1.js |
| PHYS | 31613 | 144 | — | 0480-tools-1.js |
| sigDigits | 31758 | 8 | — | 0480-tools-1.js |
| sigRound | 31768 | 13 | — | 0480-tools-1.js |
| unitShow | 31782 | 1 | — | 0480-tools-1.js |
| supNum | 31783 | 1 | — | 0480-tools-1.js |
| unitDim | 31786 | 8 | — | 0480-tools-1.js |
| physValue | 31796 | 11 | — | 0480-tools-1.js |
| physParse | 31808 | 6 | — | 0480-tools-1.js |
| physSolve | 31815 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31855 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32054 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32055 | 1 | — | 0480-tools-1.js |
| prRng | 32058 | 5 | — | 0480-tools-1.js |
| prGcd | 32063 | 1 | — | 0480-tools-1.js |
| prQ | 32064 | 1 | — | 0480-tools-1.js |
| prQtext | 32065 | 1 | — | 0480-tools-1.js |
| prPoly | 32068 | 9 | — | 0480-tools-1.js |
| prMake | 32078 | 75 | — | 0480-tools-1.js |
| prSteps | 32154 | 1 | — | 0480-tools-1.js |
| prAsk | 32155 | 6 | — | 0480-tools-1.js |
| prAnswer | 32162 | 8 | — | 0480-tools-1.js |
| prParts | 32171 | 7 | — | 0480-tools-1.js |
| prJudge | 32179 | 23 | — | 0480-tools-1.js |
| prHint | 32203 | 11 | — | 0480-tools-1.js |
| prRedo | 32214 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32215 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32216 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32220 | 2 | — | 0480-tools-1.js |
| prIsIT | 32222 | 1 | — | 0480-tools-1.js |
| prSub | 32223 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32224 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32225 | 76 | — | 0480-tools-1.js |
| prAskIT | 32301 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32327 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32339 | 18 | — | 0480-tools-1.js |
| prHintIT | 32358 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32386 | 32 | — | 0480-tools-1.js |
| itGoName | 32534 | 6 | — | 0490-tools-2.js |
| itGo | 32540 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32545 | 23 | — | 0490-tools-2.js |
| openITIndex | 32568 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32582 | 13 | — | 0490-tools-2.js |
| prPrint | 32595 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32605 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32715 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32799 | 1 | — | 0490-tools-2.js |
| cardOf | 32808 | 1 | — | 0490-tools-2.js |
| levelName | 32809 | 1 | — | 0490-tools-2.js |
| openLearn | 32810 | 30 | — | 0490-tools-2.js |
| cardGraph | 32841 | 34 | — | 0490-tools-2.js |
| cardExample | 32878 | 18 | — | 0490-tools-2.js |
| cardSection | 32896 | 1 | — | 0490-tools-2.js |
| symLearned | 32913 | 1 | — | 0490-tools-2.js |
| symDictInto | 32914 | 26 | — | 0490-tools-2.js |
| symExample | 32942 | 5 | — | 0490-tools-2.js |
| symSlider | 32948 | 25 | — | 0490-tools-2.js |
| openSymCard | 32974 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33001 | 33 | — | 0490-tools-2.js |
| openCard | 33035 | 34 | — | 0490-tools-2.js |
| autoArgs | 33070 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33080 | 27 | — | 0490-tools-2.js |
| keyWhere | 33111 | 8 | — | 0490-tools-2.js |
| howShown | 33119 | 1 | — | 0490-tools-2.js |
| howGo | 33120 | 1 | — | 0490-tools-2.js |
| howRow | 33121 | 9 | — | 0490-tools-2.js |
| cardForLine | 33131 | 24 | — | 0490-tools-2.js |
| cardKeys | 33156 | 1 | — | 0490-tools-2.js |
| cardHow | 33161 | 7 | — | 0490-tools-2.js |
| lsE | 33169 | 1 | — | 0490-tools-2.js |
| lsS | 33170 | 1 | — | 0490-tools-2.js |
| lessonFill | 33181 | 10 | — | 0490-tools-2.js |
| prHow | 33192 | 1 | — | 0490-tools-2.js |
| unitSheet | 33195 | 10 | — | 0490-tools-2.js |
| newestLine | 33208 | 1 | — | 0490-tools-2.js |
| openToolId | 33209 | 1 | — | 0490-tools-2.js |
| open3dTry | 33210 | 7 | — | 0490-tools-2.js |
| needLine | 33217 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33218 | 36 | — | 0490-tools-2.js |
| openAppCard | 33254 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33273 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33278 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33286 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33298 | 8 | — | 0500-lists.js |
| openLists | 33306 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33316 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33375 | 2 | — | 0510-result-actions.js |
| copyActs | 33377 | 1 | — | 0510-result-actions.js |
| valueSheet | 33378 | 6 | — | 0510-result-actions.js |
| resultSheet | 33386 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33400 | 7 | — | 0510-result-actions.js |
| keepResult | 33412 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33579 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33781 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33817 | 10 | — | 0520-settings.js |
| fitBar | 33833 | 8 | — | 0520-settings.js |
| fitEntry | 33851 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33867 | 10 | — | 0520-settings.js |
| precisionSheet | 33878 | 14 | — | 0520-settings.js |
| cycle | 33892 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33918 | 5 | — | 0530-about.js |
| shareApp | 33924 | 6 | — | 0530-about.js |
| sendFeedback | 33932 | 9 | — | 0530-about.js |
| openAbout | 33941 | 51 | — | 0530-about.js |
| loadLicenses | 33993 | 10 | — | 0530-about.js |
| openLicenses | 34003 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34033 | 1 | — | 0540-pro.js |
| proPrompt | 34039 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34076 | 5 | — | 0540-pro.js |
| openTerms | 34084 | 1 | — | 0540-pro.js |
| cautionLine | 34090 | 4 | — | 0540-pro.js |
| joinSentences | 34095 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34100 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34112 | 1 | — | 0540-pro.js |
| PRO_LINE | 34114 | 24 | — | 0540-pro.js |
| PRO_INFO | 34139 | 32 | — | 0540-pro.js |
| proFeatures | 34175 | 7 | — | 0540-pro.js |
| proIco | 34205 | 6 | — | 0540-pro.js |
| freeFeatures | 34212 | 6 | — | 0540-pro.js |
| openPro | 34218 | 7 | — | 0540-pro.js |
| proStrip | 34229 | 18 | — | 0540-pro.js |
| fillPro | 34247 | 78 | — | 0540-pro.js |
| buyPro | 34325 | 4 | — | 0540-pro.js |
| restorePro | 34329 | 5 | — | 0540-pro.js |
| proChanged | 34335 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34351 | 30 | — | 0550-export.js |
| plainNumber | 34386 | 4 | — | 0550-export.js |
| clearHistImport | 34398 | 4 | histImport | 0550-export.js |
| importHistory | 34402 | 6 | histImport | 0550-export.js |
| csvContext | 34423 | 6 | — | 0550-export.js |
| readContext | 34429 | 13 | — | 0550-export.js |
| mapSnapshot | 34442 | 1 | — | 0550-export.js |
| fitFormOk | 34447 | 1 | — | 0550-export.js |
| histArith | 34453 | 28 | — | 0550-export.js |
| histValueOk | 34481 | 1 | — | 0550-export.js |
| histDec | 34489 | 1 | — | 0550-export.js |
| histKindCell | 34497 | 1 | — | 0550-export.js |
| histValueCell | 34504 | 1 | — | 0550-export.js |
| histSolFits | 34507 | 9 | — | 0550-export.js |
| histValueFits | 34519 | 21 | — | 0550-export.js |
| histToolFromFile | 34544 | 15 | — | 0550-export.js |
| histKeyExpr | 34560 | 1 | — | 0550-export.js |
| histFromComma | 34562 | 7 | — | 0550-export.js |
| histFromFile | 34573 | 6 | — | 0550-export.js |
| histExprFromFile | 34582 | 4 | — | 0550-export.js |
| histMinute | 34588 | 1 | — | 0550-export.js |
| histFileSame | 34601 | 23 | — | 0550-export.js |
| histAnswerKey | 34627 | 6 | — | 0550-export.js |
| histSameLine | 34636 | 2 | — | 0550-export.js |
| renumberRead | 34642 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34657 | 6 | — | 0550-export.js |
| parseHistoryFile | 34664 | 91 | — | 0550-export.js |
| histCsvKey | 34780 | 1 | — | 0550-export.js |
| readHistoryFile | 34789 | 85 | histPinned | 0550-export.js |
| historyFileText | 34878 | 1 | — | 0550-export.js |
| exportHistory | 34881 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34912 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34917 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34925 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34935 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34941 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34950 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34968 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34998 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35021 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35028 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35063 | 7 | — | 0570-back-pause.js |
| resetKeys | 35074 | 5 | — | 0570-back-pause.js |
| resetSheet | 35079 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35104 | 12 | — | 0570-back-pause.js |
| undoReady | 35118 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35122 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35124 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35127 | 7 | — | 0570-back-pause.js |
| resetAll | 35134 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35164 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35170 | 10 | — | 0570-back-pause.js |
| resetUndo | 35180 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35240 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35249 | 4 | — | 0570-back-pause.js |
| plainObj | 35253 | 1 | — | 0570-back-pause.js |
| keptInner | 35255 | 1 | — | 0570-back-pause.js |
| nameOk | 35257 | 1 | — | 0570-back-pause.js |
| textOk | 35258 | 1 | — | 0570-back-pause.js |
| defVarOk | 35259 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35260 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35263 | 2 | — | 0570-back-pause.js |
| backupValue | 35266 | 53 | — | 0570-back-pause.js |
| backupCheck | 35322 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35371 | 4 | — | 0570-back-pause.js |
| utf8Size | 35396 | 10 | — | 0570-back-pause.js |
| megabytes | 35406 | 1 | — | 0570-back-pause.js |
| groupedInt | 35407 | 1 | — | 0570-back-pause.js |
| backupOver | 35409 | 35 | — | 0570-back-pause.js |
| backupData | 35445 | 23 | — | 0570-back-pause.js |
| backupExport | 35468 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35505 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35519 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35537 | 13 | — | 0570-back-pause.js |
| backupArrived | 35551 | 7 | — | 0570-back-pause.js |
| backupSheet | 35559 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35589 | 12 | — | 0570-back-pause.js |
| backupApply | 35601 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35649 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35650 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35683 | 3 | — | 0580-boot.js |
| activeSkin | 35686 | 1 | — | 0580-boot.js |
| skinFace | 35688 | 6 | — | 0580-boot.js |
| openSettingAt | 35695 | 8 | — | 0580-boot.js |
| openThemes | 35704 | 5 | — | 0580-boot.js |
| closeSkinTip | 35714 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35715 | 21 | skinTip | 0580-boot.js |
| tellBars | 35739 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35749 | 7 | — | 0580-boot.js |
| addKeyHint | 35757 | 4 | — | 0580-boot.js |
| syncKeyHints | 35761 | 6 | — | 0580-boot.js |
| fitKeyHints | 35769 | 13 | — | 0580-boot.js |
| applyTheme | 35783 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35814 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35838 | 20 | — | 0580-boot.js |
| chooseLanguage | 35861 | 5 | — | 0580-boot.js |
| langAutoLabel | 35867 | 5 | — | 0580-boot.js |
| langAutoNote | 35872 | 1 | — | 0580-boot.js |
| setLanguage | 35873 | 25 | — | 0580-boot.js |
| boot | 35922 | 28 | — | 0580-boot.js |
| startupMark | 35955 | 8 | — | 0580-boot.js |
| startEngine | 35963 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
