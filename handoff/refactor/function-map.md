# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,016、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22377 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30142 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29184 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23750 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22121 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5051 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27047 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25171 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15944 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33575 | 202 | settings | 0520-settings.js |
| openPlot | 13113 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21207 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24389 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31851 | 191 | tools | 0480-tools-1.js |
| openWhole | 8664 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18530 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20201 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19292 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16167 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20999 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30879 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28785 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10933 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25478 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31609 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16732 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15689 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15444 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13790 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20673 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11095 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27277 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10397 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25651 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7818 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25779 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29058 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11973 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35644 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5028 | 3 | 2 | commit, commitWork |
| stopping | 5028 | 3 | 2 | commit, commitWork |
| skinTip | 35709 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5028 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11435 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11973 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34391 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26492 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33904 | 3 | 1 | startEngine |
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
| inputNotes | 3237 | 80 | — | 0090-elements-2.js |
| withNotes | 3318 | 10 | — | 0090-elements-2.js |
| previewFor | 3330 | 25 | — | 0090-elements-2.js |
| runPreview | 3355 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3392 | 16 | — | 0090-elements-2.js |
| shownText | 3409 | 6 | — | 0090-elements-2.js |
| displayResult | 3415 | 6 | — | 0090-elements-2.js |
| copyResultText | 3423 | 5 | — | 0090-elements-2.js |
| latexOf | 3431 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3465 | 20 | — | 0090-elements-2.js |
| ungroupText | 3487 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3493 | 4 | — | 0090-elements-2.js |
| resultText | 3497 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3508 | 40 | — | 0090-elements-2.js |
| supText | 3561 | 1 | — | 0090-elements-2.js |
| topApprox | 3563 | 13 | — | 0090-elements-2.js |
| resultLines | 3577 | 7 | — | 0090-elements-2.js |
| hasUnits | 3585 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3590 | 7 | — | 0090-elements-2.js |
| numberNodes | 3600 | 41 | — | 0090-elements-2.js |
| plainInto | 3642 | 13 | — | 0090-elements-2.js |
| groupText | 3661 | 14 | — | 0090-elements-2.js |
| mathWords | 3679 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3743 | 8 | — | 0090-elements-2.js |
| mjLoad | 3757 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3777 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3814 | 7 | — | 0090-elements-2.js |
| showResult | 3821 | 20 | — | 0090-elements-2.js |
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
| openForm | 5893 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6014 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6076 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6100 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6150 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6154 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6189 | 7 | — | 0110-giac-2.js |
| showCellPos | 6196 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6201 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6229 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6239 | 1 | — | 0110-giac-2.js |
| buildEquations | 6240 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6274 | 2 | — | 0110-giac-2.js |
| removeEquation | 6276 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6287 | 6 | — | 0110-giac-2.js |
| eqSide | 6294 | 5 | — | 0110-giac-2.js |
| solveExpr | 6299 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6313 | 4 | — | 0110-giac-2.js |
| closeForm | 6317 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6329 | 4 | — | 0110-giac-2.js |
| focusBox | 6336 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6345 | 11 | — | 0110-giac-2.js |
| formEnter | 6359 | 17 | — | 0110-giac-2.js |
| formChanged | 6376 | 63 | — | 0110-giac-2.js |
| revealResult | 6443 | 14 | — | 0110-giac-2.js |
| formInsert | 6458 | 17 | — | 0110-giac-2.js |
| formCalculate | 6475 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6508 | 8 | — | 0110-giac-2.js |
| formRestore | 6516 | 8 | — | 0110-giac-2.js |
| formRemember | 6525 | 19 | — | 0110-giac-2.js |
| keepDraft | 6547 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6552 | 5 | — | 0110-giac-2.js |
| formStep | 6558 | 14 | — | 0110-giac-2.js |
| formClear | 6572 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6583 | 23 | — | 0110-giac-2.js |
| matrixCells | 6607 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6617 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6630 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6647 | 11 | — | 0110-giac-2.js |
| pasteValue | 6660 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6668 | 10 | — | 0110-giac-2.js |
| pastedValues | 6679 | 12 | — | 0110-giac-2.js |
| pasteText | 6693 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6699 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6766 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6775 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6804 | 27 | — | 0110-giac-2.js |
| parseBlock | 6831 | 17 | — | 0110-giac-2.js |
| formPaste | 6848 | 42 | — | 0110-giac-2.js |
| splitTop | 6892 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6903 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6946 | 8 | — | 0110-giac-2.js |
| hasX | 6960 | 1 | — | 0110-giac-2.js |
| hasVar | 6961 | 1 | — | 0110-giac-2.js |
| r6 | 6962 | 1 | — | 0110-giac-2.js |
| eqVars | 6963 | 4 | — | 0110-giac-2.js |
| formGraphable | 6967 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6987 | 11 | — | 0110-giac-2.js |
| around | 6998 | 1 | — | 0110-giac-2.js |
| pairText | 6999 | 1 | — | 0110-giac-2.js |
| formGraph | 7000 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7084 | 11 | — | 0120-giac-3.js |
| plotSystem | 7096 | 15 | — | 0120-giac-3.js |
| matrixRows | 7122 | 15 | — | 0120-giac-3.js |
| graphRoute | 7137 | 32 | — | 0120-giac-3.js |
| graphOf | 7169 | 23 | — | 0120-giac-3.js |
| graphLabel | 7193 | 2 | — | 0120-giac-3.js |
| plottable | 7200 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7209 | 1 | — | 0120-giac-3.js |
| beforeClose | 7211 | 4 | — | 0120-giac-3.js |
| selectBox | 7217 | 17 | — | 0120-giac-3.js |
| firstPart | 7236 | 5 | — | 0120-giac-3.js |
| referenceParts | 7254 | 1 | — | 0120-giac-3.js |
| referenceText | 7255 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7256 | 1 | — | 0120-giac-3.js |
| lineRefs | 7258 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7259 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7281 | 16 | — | 0120-giac-3.js |
| rowValue | 7302 | 7 | — | 0120-giac-3.js |
| insertText | 7312 | 7 | — | 0120-giac-3.js |
| wrapValue | 7319 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7333 | 7 | — | 0120-giac-3.js |
| roundHowText | 7341 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7347 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7372 | 4 | — | 0120-giac-3.js |
| halfUlp | 7377 | 5 | — | 0120-giac-3.js |
| keptValue | 7389 | 7 | — | 0120-giac-3.js |
| applyUnc | 7398 | 10 | — | 0120-giac-3.js |
| settlePM | 7412 | 1 | — | 0120-giac-3.js |
| settleUnc | 7417 | 21 | — | 0120-giac-3.js |
| pmRight | 7456 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7457 | 1 | — | 0120-giac-3.js |
| lossKind | 7458 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7473 | 1 | — | 0120-giac-3.js |
| lossFound | 7476 | 17 | — | 0120-giac-3.js |
| settleLoss | 7495 | 31 | — | 0120-giac-3.js |
| lossPreview | 7528 | 6 | — | 0120-giac-3.js |
| decParts | 7536 | 6 | — | 0120-giac-3.js |
| sigDigits | 7543 | 1 | — | 0120-giac-3.js |
| roundSig | 7545 | 12 | — | 0120-giac-3.js |
| decAgree | 7558 | 7 | — | 0120-giac-3.js |
| curPrecision | 7566 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7570 | 1 | — | 0120-giac-3.js |
| ansBack | 7586 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7605 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7608 | 1 | — | 0120-giac-3.js |
| bigTried | 7609 | 1 | — | 0120-giac-3.js |
| hpGet | 7610 | 1 | — | 0120-giac-3.js |
| selUnc | 7614 | 5 | — | 0120-giac-3.js |
| lineUsable | 7620 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7622 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7626 | 5 | — | 0120-giac-3.js |
| refApprox | 7632 | 10 | — | 0120-giac-3.js |
| refineRefs | 7646 | 30 | — | 0120-giac-3.js |
| lineAgain | 7681 | 1 | — | 0120-giac-3.js |
| bigExact | 7682 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7724 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7736 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7742 | 4 | — | 0120-giac-3.js |
| insertResult | 7747 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7785 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7794 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7796 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7802 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7803 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7811 | 1 | — | 0120-giac-3.js |
| renderHistory | 7819 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7858 | 4 | — | 0120-giac-3.js |
| drawOlder | 7862 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7877 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7881 | 12 | — | 0120-giac-3.js |
| historyItem | 7894 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7957 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7983 | 16 | — | 0120-giac-3.js |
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
| askUsesOf | 10692 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10704 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10705 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10707 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10716 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10719 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10730 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10731 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10748 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10763 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10764 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10766 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10813 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10831 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10839 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10860 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10861 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10872 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10885 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10919 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10933 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11087 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11096 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11114 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11123 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11144 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11150 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11171 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11177 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11187 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11202 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11234 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11239 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11278 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11297 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11341 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11408 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11416 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11436 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11441 | 14 | — | 0160-examples.js |
| runStarter | 11455 | 6 | nextOpts | 0160-examples.js |
| useExample | 11603 | 5 | — | 0160-examples.js |
| openExamples | 11608 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11642 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11677 | 7 | — | 0170-catalogs.js |
| catName | 11721 | 1 | — | 0170-catalogs.js |
| openCatalog | 11840 | 73 | — | 0170-catalogs.js |
| catalogRow | 11913 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11946 | 11 | — | 0170-catalogs.js |
| useItem | 11957 | 5 | — | 0170-catalogs.js |
| unitText | 11999 | 5 | — | 0170-catalogs.js |
| loadSugData | 12004 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12011 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12039 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12055 | 15 | — | 0170-catalogs.js |
| unitsIn | 12072 | 14 | — | 0170-catalogs.js |
| unitNote | 12086 | 1 | — | 0170-catalogs.js |
| conversionChips | 12088 | 13 | — | 0170-catalogs.js |
| nameChips | 12103 | 40 | — | 0170-catalogs.js |
| unitCategory | 12144 | 4 | — | 0170-catalogs.js |
| showSuggest | 12148 | 11 | — | 0170-catalogs.js |
| applySuggest | 12160 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12181 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12221 | 62 | — | 0170-catalogs.js |
| argContext | 12288 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12306 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12341 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12369 | 1 | — | 0180-plot.js |
| topParts | 12371 | 12 | — | 0180-plot.js |
| topEquals | 12384 | 9 | — | 0180-plot.js |
| lineItems | 12396 | 28 | — | 0180-plot.js |
| equal2dKey | 12428 | 1 | — | 0180-plot.js |
| equal2dFor | 12429 | 9 | — | 0180-plot.js |
| plotItems | 12438 | 7 | — | 0180-plot.js |
| itemDefines | 12448 | 1 | — | 0180-plot.js |
| boxKind | 12462 | 1 | — | 0180-plot.js |
| tRange | 12464 | 1 | — | 0180-plot.js |
| sampleCurve | 12466 | 27 | — | 0180-plot.js |
| marchCells | 12495 | 48 | — | 0180-plot.js |
| gridAxis | 12543 | 1 | — | 0180-plot.js |
| computeImplicit | 12545 | 50 | — | 0180-plot.js |
| implicitWindow | 12596 | 8 | — | 0180-plot.js |
| shownExpr | 12607 | 1 | — | 0180-plot.js |
| setItems | 12608 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12648 | 1 | — | 0190-sliders.js |
| sliderLetters | 12650 | 13 | — | 0190-sliders.js |
| withSliders | 12664 | 4 | — | 0190-sliders.js |
| sliderOf | 12671 | 9 | — | 0190-sliders.js |
| sliderSet | 12680 | 5 | — | 0190-sliders.js |
| sliderNum | 12686 | 5 | — | 0190-sliders.js |
| sliderValues | 12691 | 5 | — | 0190-sliders.js |
| sliderShown | 12696 | 1 | — | 0190-sliders.js |
| sliderBox | 12699 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12825 | 22 | — | 0190-sliders.js |
| sliderGif | 12849 | 39 | — | 0190-sliders.js |
| frameWithBand | 12889 | 12 | — | 0190-sliders.js |
| closedCurve | 12903 | 6 | — | 0190-sliders.js |
| selfCrossings | 12915 | 35 | — | 0190-sliders.js |
| crossesItself | 12950 | 38 | — | 0190-sliders.js |
| overlapShare | 12991 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13027 | 1 | — | 0190-sliders.js |
| curveValue | 13028 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13042 | 23 | — | 0190-sliders.js |
| computeCurves | 13065 | 9 | — | 0190-sliders.js |
| curvesBox | 13075 | 8 | — | 0190-sliders.js |
| drawCurves | 13083 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13103 | 10 | — | 0190-sliders.js |
| openPlot | 13113 | 197 | — | 0190-sliders.js |
| openPlotWith | 13318 | 30 | — | 0190-sliders.js |
| askEngine | 13354 | 4 | — | 0190-sliders.js |
| numValue | 13362 | 4 | — | 0190-sliders.js |
| exactText | 13367 | 4 | — | 0190-sliders.js |
| applyPending | 13372 | 45 | — | 0190-sliders.js |
| compute | 13417 | 92 | — | 0190-sliders.js |
| autoView | 13509 | 50 | — | 0190-sliders.js |
| ctlRoom | 13560 | 4 | — | 0190-sliders.js |
| withoutRoom | 13565 | 5 | — | 0190-sliders.js |
| gifRoom | 13571 | 5 | — | 0190-sliders.js |
| niceStep | 13576 | 6 | — | 0190-sliders.js |
| engineNum | 13583 | 3 | — | 0190-sliders.js |
| fmt | 13587 | 7 | — | 0190-sliders.js |
| gridValues | 13596 | 8 | — | 0190-sliders.js |
| viewOk | 13605 | 4 | — | 0190-sliders.js |
| draw | 13609 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13720 | 27 | — | 0190-sliders.js |
| shortValue | 13749 | 10 | — | 0190-sliders.js |
| zoom | 13759 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13790 | 134 | — | 0190-sliders.js |
| showPoint | 13924 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13950 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13999 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14000 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14005 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14021 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14025 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14026 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14041 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14068 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14078 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14099 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14155 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14158 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14167 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14178 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14189 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14200 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14224 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14237 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14258 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14272 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14291 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14309 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14311 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14324 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14351 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14353 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14358 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14379 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14381 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14400 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14423 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14429 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14436 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14455 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14481 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14493 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14506 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14513 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14514 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14516 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14517 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14523 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14540 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14567 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14635 | 56 | — | 0230-area.js |
| syncAreaBox | 14692 | 8 | — | 0230-area.js |
| setAreaOpen | 14702 | 11 | — | 0230-area.js |
| revToggled | 14715 | 11 | — | 0230-area.js |
| revFailed | 14734 | 6 | — | 0230-area.js |
| revLit | 14740 | 1 | — | 0230-area.js |
| revTo3d | 14741 | 25 | — | 0230-area.js |
| revHint | 14768 | 5 | — | 0230-area.js |
| revReady | 14775 | 7 | — | 0230-area.js |
| buildShapes | 14786 | 27 | — | 0230-area.js |
| buildShapes2d | 14813 | 1 | — | 0230-area.js |
| drawShape2d | 14816 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14827 | 19 | — | 0230-area.js |
| areaG | 14846 | 1 | — | 0230-area.js |
| areaTyped | 14850 | 1 | — | 0230-area.js |
| areaPairChanged | 14851 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14918 | 16 | — | 0230-area.js |
| findCrossings | 14936 | 32 | — | 0230-area.js |
| niceNumber | 14970 | 14 | — | 0230-area.js |
| short | 14984 | 1 | — | 0230-area.js |
| numberPart | 14986 | 4 | — | 0230-area.js |
| splitRoots | 14991 | 8 | — | 0230-area.js |
| computeArea | 15002 | 10 | — | 0230-area.js |
| areaKey | 15013 | 4 | — | 0230-area.js |
| showAreaMode | 15017 | 7 | — | 0230-area.js |
| setAreaMode | 15024 | 11 | — | 0230-area.js |
| revealArea | 15036 | 9 | — | 0230-area.js |
| computeAreaOnly | 15046 | 72 | — | 0230-area.js |
| numberPartVec | 15118 | 1 | — | 0230-area.js |
| seriesY | 15121 | 11 | — | 0230-area.js |
| drawArea | 15132 | 88 | — | 0230-area.js |
| fmtK | 15221 | 5 | — | 0230-area.js |
| revState | 15227 | 4 | — | 0230-area.js |
| revUndoable | 15231 | 12 | — | 0230-area.js |
| revRestore | 15243 | 7 | — | 0230-area.js |
| revOpen | 15251 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15270 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15271 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15273 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15278 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15288 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15291 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15304 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15338 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15345 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15353 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15373 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15383 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15387 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15442 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15444 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15582 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15609 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15689 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15833 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15865 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15878 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15894 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15895 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15897 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15909 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15922 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15929 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15933 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15944 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16150 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16167 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16333 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16351 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16354 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16378 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16398 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16405 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16430 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16443 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16509 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16623 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16658 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16671 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16701 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16723 | 1 | — | 0260-volume.js |
| shapeTo3d | 16725 | 7 | — | 0260-volume.js |
| buildVolume3d | 16732 | 143 | — | 0260-volume.js |
| volumeAuto | 16877 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16889 | 6 | — | 0260-volume.js |
| drawSphere | 16897 | 25 | — | 0260-volume.js |
| clearVolume | 16923 | 8 | — | 0260-volume.js |
| setVolumeShade | 16933 | 15 | — | 0260-volume.js |
| solidNow | 16956 | 7 | — | 0260-volume.js |
| showSolidValues | 16963 | 17 | — | 0260-volume.js |
| solidRefresh | 16981 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16986 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16993 | 30 | — | 0260-volume.js |
| volumeSetup | 17024 | 10 | — | 0260-volume.js |
| realRegion | 17044 | 9 | — | 0260-volume.js |
| findRealRegion | 17053 | 58 | — | 0260-volume.js |
| signChanges | 17112 | 9 | — | 0260-volume.js |
| polar | 17121 | 1 | — | 0260-volume.js |
| regionExpr | 17124 | 6 | — | 0260-volume.js |
| regionNumeric | 17132 | 10 | — | 0260-volume.js |
| regionDigits | 17143 | 1 | — | 0260-volume.js |
| regionExact | 17149 | 1 | — | 0260-volume.js |
| regionIntegral | 17152 | 9 | — | 0260-volume.js |
| aboutValue | 17162 | 1 | — | 0260-volume.js |
| computeVolume | 17165 | 32 | — | 0260-volume.js |
| encOffer | 17200 | 9 | — | 0260-volume.js |
| computeSurface | 17211 | 64 | — | 0260-volume.js |
| encD | 17298 | 1 | — | 0260-volume.js |
| encGrid | 17300 | 5 | — | 0260-volume.js |
| encParts | 17306 | 22 | — | 0260-volume.js |
| encEdge | 17330 | 14 | — | 0260-volume.js |
| nearSimples | 17345 | 12 | — | 0260-volume.js |
| nearSimple | 17357 | 1 | — | 0260-volume.js |
| shiftSq | 17359 | 1 | — | 0260-volume.js |
| encValues | 17361 | 1 | — | 0260-volume.js |
| encRound | 17363 | 39 | — | 0260-volume.js |
| encRect | 17404 | 33 | — | 0260-volume.js |
| encSum | 17439 | 28 | — | 0260-volume.js |
| encNumeric | 17469 | 6 | — | 0260-volume.js |
| encText | 17476 | 12 | — | 0260-volume.js |
| encExpr | 17490 | 13 | — | 0260-volume.js |
| encIntegral | 17505 | 20 | — | 0260-volume.js |
| encRegion | 17528 | 34 | — | 0260-volume.js |
| computeEnclosed | 17563 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17653 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17654 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17668 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17685 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17687 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17786 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17858 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17875 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17875 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17877 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17884 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17899 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17907 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17913 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17947 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17957 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17969 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18053 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18059 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18077 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18150 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18152 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18161 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18186 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18217 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18283 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18303 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18316 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18327 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18328 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18334 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18384 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18385 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18391 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18415 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18424 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18455 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18462 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18465 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18472 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18490 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18494 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18517 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18524 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18529 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18530 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18710 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18723 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18773 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18781 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18797 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18831 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18849 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18850 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18857 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18863 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18875 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18880 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18895 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18914 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18935 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18985 | 10 | — | 0290-3d-plot-1.js |
| labText | 18996 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18999 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19000 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19011 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19026 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19031 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19050 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19065 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19094 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19096 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19098 | 1 | — | 0290-3d-plot-1.js |
| digits | 19100 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19110 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19114 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19121 | 29 | — | 0290-3d-plot-1.js |
| digText | 19151 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19160 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19162 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19164 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19168 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19180 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19260 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19269 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19285 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19292 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19461 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19488 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19517 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19538 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19550 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19563 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19576 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19636 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19639 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19668 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19746 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19777 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19819 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19865 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19872 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19878 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19887 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19892 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19898 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19899 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19900 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19904 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19905 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19906 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19914 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19966 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19990 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20047 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20077 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20108 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20132 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20139 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20194 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20201 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20412 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20431 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20474 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20477 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20478 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20480 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20484 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20490 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20605 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20653 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20673 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20808 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20821 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20878 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20999 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21164 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21207 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21407 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21428 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21430 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21441 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21460 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21491 | 1 | — | 0310-3d-plot-3.js |
| pp | 21493 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21496 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21503 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21513 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21520 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21558 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21598 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21606 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21613 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21643 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21645 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21652 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21669 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21683 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21758 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21873 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21943 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21972 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22025 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22050 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22109 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22121 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22373 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22377 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23160 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23173 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23194 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23225 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23445 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23446 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23448 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23457 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23458 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23460 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23463 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23464 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23470 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23481 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23482 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23495 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23528 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23540 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23560 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23583 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23607 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23628 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23643 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23663 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23688 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23698 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23721 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23750 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24274 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24280 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24282 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24301 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24359 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24363 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24369 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24377 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24389 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24591 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24594 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24597 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24598 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24599 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24625 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24632 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24644 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24653 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24673 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24696 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24702 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24706 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24725 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24763 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24807 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24841 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24843 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24844 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24850 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24852 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24864 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24877 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24889 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24900 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24919 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24932 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24954 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24961 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24973 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24978 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25023 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25051 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25066 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25103 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25171 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25382 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25407 | 14 | — | 0380-user-definitions.js |
| noteNames | 25422 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25438 | 26 | — | 0380-user-definitions.js |
| renameDef | 25468 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25477 | 1 | — | 0380-user-definitions.js |
| openDefs | 25478 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25625 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25633 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25652 | 9 | — | 0390-exchange-rates.js |
| openRates | 25661 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25695 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25705 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25706 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25715 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25726 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25736 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25780 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25800 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25811 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25824 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25837 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25838 | 28 | — | 0400-history-search-selection.js |
| selKey | 25871 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25872 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25896 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25921 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25929 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25957 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25965 | 12 | — | 0400-history-search-selection.js |
| selMore | 25977 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26050 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26055 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26067 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26068 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26084 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26093 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26118 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26143 | 12 | — | 0410-memory-keys.js |
| showMemory | 26155 | 6 | — | 0410-memory-keys.js |
| memOp | 26167 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26184 | 3 | — | 0410-memory-keys.js |
| memAdd | 26187 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26237 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26254 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26264 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26270 | 5 | — | 0420-what-is-new.js |
| closeNews | 26277 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26278 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26323 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26346 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26350 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26361 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26363 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26392 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26402 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26407 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26416 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26466 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26468 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26484 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26493 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26502 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26520 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26542 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26560 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26569 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26586 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26589 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26595 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26604 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26614 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26625 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26648 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26669 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26670 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26684 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26690 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26696 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26711 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26815 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26822 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26850 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26856 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26865 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26872 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26881 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26886 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26891 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26892 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26893 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26902 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26907 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26918 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26925 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26949 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26952 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26969 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27000 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27007 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27010 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27013 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27017 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27028 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27047 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27262 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27280 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27282 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27290 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27293 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27302 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27309 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27316 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27344 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27345 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27349 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27361 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27375 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27437 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27470 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27559 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27572 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27605 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27668 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27670 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27706 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27713 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27715 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27716 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27718 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27718 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27719 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27721 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27724 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27727 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27734 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27735 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27739 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27752 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27762 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27766 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27827 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27837 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27847 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27950 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28025 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28075 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28148 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28188 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28193 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28199 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28257 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28266 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28287 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28294 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28340 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28355 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28359 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28365 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28371 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28417 | 1 | — | 0450-conversion.js |
| fuelFrom | 28418 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28421 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28440 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28442 | 5 | — | 0460-statistics-1.js |
| statNum | 28448 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28463 | 5 | — | 0460-statistics-1.js |
| statVal | 28472 | 4 | — | 0460-statistics-1.js |
| statPlain | 28484 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28495 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28507 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28519 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28532 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28539 | 4 | — | 0460-statistics-1.js |
| statMedian | 28549 | 1 | — | 0460-statistics-1.js |
| statSum | 28553 | 5 | — | 0460-statistics-1.js |
| statOne | 28559 | 17 | — | 0460-statistics-1.js |
| allSame | 28579 | 1 | — | 0460-statistics-1.js |
| statLine | 28582 | 17 | — | 0460-statistics-1.js |
| statR2 | 28601 | 10 | — | 0460-statistics-1.js |
| statModels | 28612 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28731 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28741 | 14 | — | 0460-statistics-1.js |
| slipKey | 28783 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28785 | 155 | — | 0460-statistics-1.js |
| importDecode | 28955 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28972 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28993 | 7 | — | 0460-statistics-1.js |
| importParse | 29001 | 33 | — | 0460-statistics-1.js |
| importFailText | 29034 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29045 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29060 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29135 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29159 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29165 | 2 | — | 0460-statistics-1.js |
| noteWord | 29168 | 1 | — | 0460-statistics-1.js |
| noteUses | 29170 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29184 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29847 | 9 | — | 0460-statistics-1.js |
| DISTS | 29857 | 7 | — | 0460-statistics-1.js |
| distCheck | 29866 | 7 | — | 0460-statistics-1.js |
| distPdf | 29874 | 14 | — | 0460-statistics-1.js |
| distMoments | 29909 | 7 | — | 0470-statistics-2.js |
| distRange | 29916 | 8 | — | 0470-statistics-2.js |
| distExpr | 29930 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29947 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29990 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30018 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30034 | 8 | — | 0470-statistics-2.js |
| tickNum | 30042 | 1 | — | 0470-statistics-2.js |
| binStep | 30046 | 10 | — | 0470-statistics-2.js |
| statPoly | 30057 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30078 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30080 | 1 | — | 0470-statistics-2.js |
| statsNow | 30086 | 1 | — | 0470-statistics-2.js |
| statsWith | 30093 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30105 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30128 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30142 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30879 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31244 | 1 | — | 0480-tools-1.js |
| toolMatches | 31245 | 6 | — | 0480-tools-1.js |
| toolTexts | 31256 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31269 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31278 | 4 | — | 0480-tools-1.js |
| toolMoment | 31287 | 1 | — | 0480-tools-1.js |
| toolCopy | 31288 | 1 | — | 0480-tools-1.js |
| toolKeep | 31289 | 1 | — | 0480-tools-1.js |
| toolMemo | 31291 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31292 | 1 | — | 0480-tools-1.js |
| itApi | 31293 | 8 | — | 0480-tools-1.js |
| loadCAD | 31302 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31308 | 4 | — | 0480-tools-1.js |
| cadApi | 31312 | 12 | — | 0480-tools-1.js |
| openCAD | 31324 | 4 | — | 0480-tools-1.js |
| pickCad | 31330 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31355 | 8 | — | 0480-tools-1.js |
| cadArrived | 31363 | 26 | — | 0480-tools-1.js |
| loadAR | 31390 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31393 | 4 | — | 0480-tools-1.js |
| arApi | 31399 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31406 | 3 | — | 0480-tools-1.js |
| loadTech | 31412 | 4 | — | 0480-tools-1.js |
| jsonOf | 31416 | 1 | — | 0480-tools-1.js |
| techApi | 31417 | 23 | — | 0480-tools-1.js |
| openTech | 31440 | 3 | — | 0480-tools-1.js |
| addToolLine | 31445 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31458 | 1 | — | 0480-tools-1.js |
| itKindOf | 31463 | 15 | — | 0480-tools-1.js |
| itWork | 31478 | 4 | — | 0480-tools-1.js |
| itPreview | 31483 | 8 | — | 0480-tools-1.js |
| itCommit | 31492 | 8 | — | 0480-tools-1.js |
| updateItBand | 31503 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31519 | 3 | — | 0480-tools-1.js |
| useTool | 31522 | 11 | — | 0480-tools-1.js |
| toolRow | 31533 | 5 | — | 0480-tools-1.js |
| openTools | 31538 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31581 | 2 | — | 0480-tools-1.js |
| PV | 31584 | 23 | — | 0480-tools-1.js |
| PHYS | 31609 | 144 | — | 0480-tools-1.js |
| sigDigits | 31754 | 8 | — | 0480-tools-1.js |
| sigRound | 31764 | 13 | — | 0480-tools-1.js |
| unitShow | 31778 | 1 | — | 0480-tools-1.js |
| supNum | 31779 | 1 | — | 0480-tools-1.js |
| unitDim | 31782 | 8 | — | 0480-tools-1.js |
| physValue | 31792 | 11 | — | 0480-tools-1.js |
| physParse | 31804 | 6 | — | 0480-tools-1.js |
| physSolve | 31811 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31851 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32050 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32051 | 1 | — | 0480-tools-1.js |
| prRng | 32054 | 5 | — | 0480-tools-1.js |
| prGcd | 32059 | 1 | — | 0480-tools-1.js |
| prQ | 32060 | 1 | — | 0480-tools-1.js |
| prQtext | 32061 | 1 | — | 0480-tools-1.js |
| prPoly | 32064 | 9 | — | 0480-tools-1.js |
| prMake | 32074 | 75 | — | 0480-tools-1.js |
| prSteps | 32150 | 1 | — | 0480-tools-1.js |
| prAsk | 32151 | 6 | — | 0480-tools-1.js |
| prAnswer | 32158 | 8 | — | 0480-tools-1.js |
| prParts | 32167 | 7 | — | 0480-tools-1.js |
| prJudge | 32175 | 23 | — | 0480-tools-1.js |
| prHint | 32199 | 11 | — | 0480-tools-1.js |
| prRedo | 32210 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32211 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32212 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32216 | 2 | — | 0480-tools-1.js |
| prIsIT | 32218 | 1 | — | 0480-tools-1.js |
| prSub | 32219 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32220 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32221 | 76 | — | 0480-tools-1.js |
| prAskIT | 32297 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32323 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32335 | 18 | — | 0480-tools-1.js |
| prHintIT | 32354 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32382 | 32 | — | 0480-tools-1.js |
| itGoName | 32530 | 6 | — | 0490-tools-2.js |
| itGo | 32536 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32541 | 23 | — | 0490-tools-2.js |
| openITIndex | 32564 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32578 | 13 | — | 0490-tools-2.js |
| prPrint | 32591 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32601 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32711 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32795 | 1 | — | 0490-tools-2.js |
| cardOf | 32804 | 1 | — | 0490-tools-2.js |
| levelName | 32805 | 1 | — | 0490-tools-2.js |
| openLearn | 32806 | 30 | — | 0490-tools-2.js |
| cardGraph | 32837 | 34 | — | 0490-tools-2.js |
| cardExample | 32874 | 18 | — | 0490-tools-2.js |
| cardSection | 32892 | 1 | — | 0490-tools-2.js |
| symLearned | 32909 | 1 | — | 0490-tools-2.js |
| symDictInto | 32910 | 26 | — | 0490-tools-2.js |
| symExample | 32938 | 5 | — | 0490-tools-2.js |
| symSlider | 32944 | 25 | — | 0490-tools-2.js |
| openSymCard | 32970 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32997 | 33 | — | 0490-tools-2.js |
| openCard | 33031 | 34 | — | 0490-tools-2.js |
| autoArgs | 33066 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33076 | 27 | — | 0490-tools-2.js |
| keyWhere | 33107 | 8 | — | 0490-tools-2.js |
| howShown | 33115 | 1 | — | 0490-tools-2.js |
| howGo | 33116 | 1 | — | 0490-tools-2.js |
| howRow | 33117 | 9 | — | 0490-tools-2.js |
| cardForLine | 33127 | 24 | — | 0490-tools-2.js |
| cardKeys | 33152 | 1 | — | 0490-tools-2.js |
| cardHow | 33157 | 7 | — | 0490-tools-2.js |
| lsE | 33165 | 1 | — | 0490-tools-2.js |
| lsS | 33166 | 1 | — | 0490-tools-2.js |
| lessonFill | 33177 | 10 | — | 0490-tools-2.js |
| prHow | 33188 | 1 | — | 0490-tools-2.js |
| unitSheet | 33191 | 10 | — | 0490-tools-2.js |
| newestLine | 33204 | 1 | — | 0490-tools-2.js |
| openToolId | 33205 | 1 | — | 0490-tools-2.js |
| open3dTry | 33206 | 7 | — | 0490-tools-2.js |
| needLine | 33213 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33214 | 36 | — | 0490-tools-2.js |
| openAppCard | 33250 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33269 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33274 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33282 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33294 | 8 | — | 0500-lists.js |
| openLists | 33302 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33312 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33371 | 2 | — | 0510-result-actions.js |
| copyActs | 33373 | 1 | — | 0510-result-actions.js |
| valueSheet | 33374 | 6 | — | 0510-result-actions.js |
| resultSheet | 33382 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33396 | 7 | — | 0510-result-actions.js |
| keepResult | 33408 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33575 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33777 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33813 | 10 | — | 0520-settings.js |
| fitBar | 33829 | 8 | — | 0520-settings.js |
| fitEntry | 33847 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33863 | 10 | — | 0520-settings.js |
| precisionSheet | 33874 | 14 | — | 0520-settings.js |
| cycle | 33888 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33914 | 5 | — | 0530-about.js |
| shareApp | 33920 | 6 | — | 0530-about.js |
| sendFeedback | 33928 | 9 | — | 0530-about.js |
| openAbout | 33937 | 51 | — | 0530-about.js |
| loadLicenses | 33989 | 10 | — | 0530-about.js |
| openLicenses | 33999 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34029 | 1 | — | 0540-pro.js |
| proPrompt | 34035 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34072 | 5 | — | 0540-pro.js |
| openTerms | 34080 | 1 | — | 0540-pro.js |
| cautionLine | 34086 | 4 | — | 0540-pro.js |
| joinSentences | 34091 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34096 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34108 | 1 | — | 0540-pro.js |
| PRO_LINE | 34110 | 24 | — | 0540-pro.js |
| PRO_INFO | 34135 | 32 | — | 0540-pro.js |
| proFeatures | 34171 | 7 | — | 0540-pro.js |
| proIco | 34201 | 6 | — | 0540-pro.js |
| freeFeatures | 34208 | 6 | — | 0540-pro.js |
| openPro | 34214 | 7 | — | 0540-pro.js |
| proStrip | 34225 | 18 | — | 0540-pro.js |
| fillPro | 34243 | 78 | — | 0540-pro.js |
| buyPro | 34321 | 4 | — | 0540-pro.js |
| restorePro | 34325 | 5 | — | 0540-pro.js |
| proChanged | 34331 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34347 | 30 | — | 0550-export.js |
| plainNumber | 34382 | 4 | — | 0550-export.js |
| clearHistImport | 34394 | 4 | histImport | 0550-export.js |
| importHistory | 34398 | 6 | histImport | 0550-export.js |
| csvContext | 34419 | 6 | — | 0550-export.js |
| readContext | 34425 | 13 | — | 0550-export.js |
| mapSnapshot | 34438 | 1 | — | 0550-export.js |
| fitFormOk | 34443 | 1 | — | 0550-export.js |
| histArith | 34449 | 28 | — | 0550-export.js |
| histValueOk | 34477 | 1 | — | 0550-export.js |
| histDec | 34485 | 1 | — | 0550-export.js |
| histKindCell | 34493 | 1 | — | 0550-export.js |
| histValueCell | 34500 | 1 | — | 0550-export.js |
| histSolFits | 34503 | 9 | — | 0550-export.js |
| histValueFits | 34515 | 21 | — | 0550-export.js |
| histToolFromFile | 34540 | 15 | — | 0550-export.js |
| histKeyExpr | 34556 | 1 | — | 0550-export.js |
| histFromComma | 34558 | 7 | — | 0550-export.js |
| histFromFile | 34569 | 6 | — | 0550-export.js |
| histExprFromFile | 34578 | 4 | — | 0550-export.js |
| histMinute | 34584 | 1 | — | 0550-export.js |
| histFileSame | 34597 | 23 | — | 0550-export.js |
| histAnswerKey | 34623 | 6 | — | 0550-export.js |
| histSameLine | 34632 | 2 | — | 0550-export.js |
| renumberRead | 34638 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34653 | 6 | — | 0550-export.js |
| parseHistoryFile | 34660 | 91 | — | 0550-export.js |
| histCsvKey | 34776 | 1 | — | 0550-export.js |
| readHistoryFile | 34785 | 85 | histPinned | 0550-export.js |
| historyFileText | 34874 | 1 | — | 0550-export.js |
| exportHistory | 34877 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34908 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34913 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34921 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34931 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34937 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34946 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34964 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34994 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35017 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35024 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35059 | 7 | — | 0570-back-pause.js |
| resetKeys | 35070 | 5 | — | 0570-back-pause.js |
| resetSheet | 35075 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35100 | 12 | — | 0570-back-pause.js |
| undoReady | 35114 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35118 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35120 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35123 | 7 | — | 0570-back-pause.js |
| resetAll | 35130 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35160 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35166 | 10 | — | 0570-back-pause.js |
| resetUndo | 35176 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35236 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35245 | 4 | — | 0570-back-pause.js |
| plainObj | 35249 | 1 | — | 0570-back-pause.js |
| keptInner | 35251 | 1 | — | 0570-back-pause.js |
| nameOk | 35253 | 1 | — | 0570-back-pause.js |
| textOk | 35254 | 1 | — | 0570-back-pause.js |
| defVarOk | 35255 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35256 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35259 | 2 | — | 0570-back-pause.js |
| backupValue | 35262 | 53 | — | 0570-back-pause.js |
| backupCheck | 35318 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35367 | 4 | — | 0570-back-pause.js |
| utf8Size | 35392 | 10 | — | 0570-back-pause.js |
| megabytes | 35402 | 1 | — | 0570-back-pause.js |
| groupedInt | 35403 | 1 | — | 0570-back-pause.js |
| backupOver | 35405 | 35 | — | 0570-back-pause.js |
| backupData | 35441 | 23 | — | 0570-back-pause.js |
| backupExport | 35464 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35501 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35515 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35533 | 13 | — | 0570-back-pause.js |
| backupArrived | 35547 | 7 | — | 0570-back-pause.js |
| backupSheet | 35555 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35585 | 12 | — | 0570-back-pause.js |
| backupApply | 35597 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35645 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35646 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35679 | 3 | — | 0580-boot.js |
| activeSkin | 35682 | 1 | — | 0580-boot.js |
| skinFace | 35684 | 6 | — | 0580-boot.js |
| openSettingAt | 35691 | 8 | — | 0580-boot.js |
| openThemes | 35700 | 5 | — | 0580-boot.js |
| closeSkinTip | 35710 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35711 | 21 | skinTip | 0580-boot.js |
| tellBars | 35735 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35745 | 7 | — | 0580-boot.js |
| addKeyHint | 35753 | 4 | — | 0580-boot.js |
| syncKeyHints | 35757 | 6 | — | 0580-boot.js |
| fitKeyHints | 35765 | 13 | — | 0580-boot.js |
| applyTheme | 35779 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35810 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35834 | 20 | — | 0580-boot.js |
| chooseLanguage | 35857 | 5 | — | 0580-boot.js |
| langAutoLabel | 35863 | 5 | — | 0580-boot.js |
| langAutoNote | 35868 | 1 | — | 0580-boot.js |
| setLanguage | 35869 | 25 | — | 0580-boot.js |
| boot | 35918 | 28 | — | 0580-boot.js |
| startupMark | 35951 | 8 | — | 0580-boot.js |
| startEngine | 35959 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
