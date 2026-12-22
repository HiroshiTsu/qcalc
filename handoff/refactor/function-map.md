# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,535、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22733 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30537 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29566 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24118 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22477 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5134 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27425 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25544 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34025 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16289 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13403 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21563 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24762 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32283 | 193 | tools | 0480-tools-1.js |
| openWhole | 8864 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18882 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20556 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31275 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19647 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16512 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21355 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29166 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11172 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25853 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32041 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17077 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16034 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15788 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14083 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21029 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11334 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1564 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2555 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27658 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1438 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10606 | 36 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1571 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2061 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2296 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26026 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8001 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2520 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26154 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29439 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1568 | 46 | 2 | keepLine, releaseKept |
| histSel | 1546 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1573 | 7 | 2 | liveCell, liveCellOff |
| page | 1855 | 7 | 2 | setPage, settingsChanged |
| sugData | 12259 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36162 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1546 | 4 | 2 | closeNews, showNews |
| memory | 1548 | 4 | 2 | memAdd, memOp |
| fromBand | 1574 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 502 | 3 | 2 | ansAgain, ansBack |
| committing | 5111 | 3 | 2 | commit, commitWork |
| stopping | 5111 | 3 | 2 | commit, commitWork |
| skinTip | 36227 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1546 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1573 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1644 | 2 | 2 | autoFold, foldKeys |
| refitT | 670 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 751 | 1 | 2 | openSettings, saveSettings |
| livePending | 1572 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5111 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11705 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12259 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34851 | 1 | 2 | clearHistImport, importHistory |
| S | 719 | 79 | 1 | openSettings |
| NF | 790 | 45 | 1 | applyNumFmt |
| commaMode | 790 | 35 | 1 | applyNumFmt |
| engineReady | 3123 | 11 | 1 | startEngine |
| ansNos | 1455 | 8 | 1 | setAnsNos |
| PRO | 1014 | 6 | 1 | proChanged |
| keysFolded | 2105 | 6 | 1 | foldKeys |
| dualKeys | 2061 | 5 | 1 | applyDualKeys |
| histTouching | 1587 | 4 | 1 | histTouchEnd |
| rpnKeys | 2014 | 4 | 1 | buildKeypad |
| digitsSeen | 26869 | 4 | 1 | digitsMark |
| histReveal | 1577 | 3 | 1 | revealHistLine |
| pinch | 1704 | 3 | 1 | bindPinch |
| engineName | 34364 | 3 | 1 | startEngine |
| toastTimer | 339 | 2 | 1 | toast |
| ansFromPage | 512 | 2 | 1 | setAnsFromPage |
| liveRes | 1572 | 2 | 1 | showPreview |
| progEl | 2233 | 2 | 1 | progBand |
| previewTimer | 3123 | 2 | 1 | exprChanged |
| busyTimer | 5111 | 2 | 1 | commitWork |
| flashTimer | 5405 | 2 | 1 | flashRecorded |
| heldTimer | 354 | 1 | 1 | heldNote |
| fitScales | 670 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 329 | 1 | — | 0020-helpers.js |
| trf | 332 | 1 | — | 0020-helpers.js |
| vibrate | 337 | 1 | — | 0020-helpers.js |
| toast | 342 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 355 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 360 | 4 | — | 0020-helpers.js |
| copyText | 366 | 4 | — | 0020-helpers.js |
| openUrl | 370 | 4 | — | 0020-helpers.js |
| manualLang | 384 | 1 | — | 0020-helpers.js |
| manualUrl | 385 | 1 | — | 0020-helpers.js |
| manualPdf | 386 | 1 | — | 0020-helpers.js |
| loadManual | 387 | 11 | — | 0020-helpers.js |
| openManualWeb | 399 | 4 | — | 0020-helpers.js |
| openManual | 404 | 13 | — | 0020-helpers.js |
| renderManual | 417 | 32 | — | 0020-helpers.js |
| manualGo | 449 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 518 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 648 | 1 | — | 0040-settings.js |
| clampText | 649 | 1 | — | 0040-settings.js |
| textFactor | 650 | 1 | — | 0040-settings.js |
| textScale | 651 | 1 | — | 0040-settings.js |
| histScale | 652 | 1 | — | 0040-settings.js |
| wrapMode | 660 | 1 | — | 0040-settings.js |
| wrapChars | 661 | 1 | — | 0040-settings.js |
| applyWrap | 662 | 5 | — | 0040-settings.js |
| applyTextSize | 671 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 687 | 5 | refitT | 0040-settings.js |
| setTextFactor | 694 | 8 | — | 0040-settings.js |
| saveSettings | 752 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 772 | 4 | — | 0050-number-format.js |
| localeFormat | 779 | 11 | — | 0050-number-format.js |
| groupLike | 797 | 14 | — | 0050-number-format.js |
| applyNumFmt | 812 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 834 | 13 | — | 0050-number-format.js |
| isDigit | 847 | 1 | — | 0050-number-format.js |
| ungroupDots | 853 | 4 | — | 0050-number-format.js |
| toInternal | 857 | 10 | — | 0050-number-format.js |
| toDisplay | 868 | 8 | — | 0050-number-format.js |
| mathSource | 892 | 13 | — | 0050-number-format.js |
| commaMath | 906 | 17 | — | 0050-number-format.js |
| decSign | 924 | 1 | — | 0050-number-format.js |
| digitSpaces | 936 | 22 | — | 0050-number-format.js |
| groupedRun | 961 | 11 | — | 0050-number-format.js |
| formatProblem | 973 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1015 | 8 | — | 0060-pro.js |
| proOffered | 1023 | 1 | — | 0060-pro.js |
| hasPro | 1024 | 1 | — | 0060-pro.js |
| proGate | 1095 | 6 | — | 0060-pro.js |
| maxPrecision | 1101 | 1 | — | 0060-pro.js |
| try3dLeft | 1111 | 4 | — | 0060-pro.js |
| can3d | 1115 | 1 | — | 0060-pro.js |
| may3d | 1117 | 1 | — | 0060-pro.js |
| open3dOk | 1119 | 6 | — | 0060-pro.js |
| startTry3d | 1125 | 6 | — | 0060-pro.js |
| endTry3d | 1132 | 7 | — | 0060-pro.js |
| showTry3d | 1139 | 1 | — | 0060-pro.js |
| trycadLeft | 1144 | 1 | — | 0060-pro.js |
| trycadMark | 1148 | 1 | — | 0060-pro.js |
| trycadWasOn | 1149 | 1 | — | 0060-pro.js |
| cadOk | 1150 | 12 | — | 0060-pro.js |
| endTrycad | 1162 | 6 | — | 0060-pro.js |
| left3d | 1170 | 6 | — | 0060-pro.js |
| reviewApi | 1200 | 4 | — | 0060-pro.js |
| reviewRec | 1204 | 1 | — | 0060-pro.js |
| installTime | 1212 | 6 | — | 0060-pro.js |
| reviewWhy | 1219 | 22 | — | 0060-pro.js |
| reviewMoment | 1242 | 6 | — | 0060-pro.js |
| askReview | 1248 | 6 | — | 0060-pro.js |
| reviewNote | 1254 | 1 | — | 0060-pro.js |
| noteUse | 1260 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1265 | 9 | — | 0060-pro.js |
| reviewDone | 1275 | 7 | — | 0060-pro.js |
| decimalsOnly | 1289 | 1 | — | 0060-pro.js |
| optsFor | 1290 | 4 | — | 0060-pro.js |
| addNotes | 1297 | 4 | — | 0060-pro.js |
| exactBeside | 1304 | 4 | — | 0060-pro.js |
| plainerForms | 1308 | 16 | — | 0060-pro.js |
| engineOpts | 1324 | 7 | — | 0060-pro.js |
| timeLimit | 1345 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1363 | 14 | — | 0070-history.js |
| histLineCheck | 1403 | 16 | — | 0070-history.js |
| validAnsNo | 1419 | 1 | — | 0070-history.js |
| histNoOf | 1437 | 1 | — | 0070-history.js |
| numberLines | 1440 | 6 | histNo | 0070-history.js |
| ansSkip | 1454 | 1 | — | 0070-history.js |
| setAnsNos | 1463 | 4 | ansNos | 0070-history.js |
| ansOf | 1469 | 13 | — | 0070-history.js |
| ansFollowHistory | 1484 | 12 | — | 0070-history.js |
| ansNowIndex | 1497 | 6 | — | 0070-history.js |
| toAsk | 1518 | 1 | — | 0070-history.js |
| askUses | 1519 | 16 | — | 0070-history.js |
| saveHistoryNow | 1536 | 1 | — | 0070-history.js |
| trimHistory | 1539 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1598 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1604 | 1 | — | 0080-elements-1.js |
| histUser | 1605 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1606 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1632 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1647 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1658 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1680 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1686 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1705 | 1 | — | 0080-elements-1.js |
| pinchApply | 1708 | 9 | — | 0080-elements-1.js |
| freezeLong | 1721 | 9 | — | 0080-elements-1.js |
| thawLong | 1730 | 1 | — | 0080-elements-1.js |
| bindPinch | 1731 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1841 | 1 | — | 0080-elements-1.js |
| makeKey | 1880 | 44 | — | 0080-elements-1.js |
| bindPress | 1927 | 26 | — | 0080-elements-1.js |
| openVarPop | 1956 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1970 | 1 | — | 0080-elements-1.js |
| symPage | 1974 | 23 | — | 0080-elements-1.js |
| symFields | 1998 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2015 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2063 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2086 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2087 | 12 | — | 0080-elements-1.js |
| foldKeys | 2106 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2122 | 35 | — | 0080-elements-1.js |
| setPage | 2157 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2170 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2183 | 9 | — | 0080-elements-1.js |
| progOn | 2203 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2204 | 4 | — | 0080-elements-1.js |
| progType | 2209 | 7 | — | 0080-elements-1.js |
| progInt | 2217 | 5 | — | 0080-elements-1.js |
| progParts | 2222 | 11 | — | 0080-elements-1.js |
| progBand | 2234 | 10 | progEl | 0080-elements-1.js |
| progSave | 2244 | 1 | — | 0080-elements-1.js |
| rpnClean | 2260 | 9 | — | 0080-elements-1.js |
| rpnItem | 2270 | 8 | — | 0080-elements-1.js |
| rpnLine | 2279 | 1 | — | 0080-elements-1.js |
| rpnFill | 2281 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2288 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2295 | 1 | — | 0080-elements-1.js |
| rpnSave | 2297 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2298 | 1 | — | 0080-elements-1.js |
| rpnKey | 2302 | 7 | — | 0080-elements-1.js |
| rpnArg | 2312 | 14 | — | 0080-elements-1.js |
| rpnWork | 2329 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2339 | 1 | — | 0080-elements-1.js |
| rpnTake | 2340 | 15 | — | 0080-elements-1.js |
| rpnOp | 2355 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2380 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2391 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2402 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2408 | 7 | — | 0080-elements-1.js |
| rpnShown | 2419 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2432 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2463 | 6 | — | 0080-elements-1.js |
| progRefresh | 2470 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2475 | 37 | — | 0080-elements-1.js |
| offerUndo | 2521 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2526 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2544 | 8 | — | 0080-elements-1.js |
| tgt | 2556 | 1 | — | 0080-elements-1.js |
| targetChanged | 2557 | 1 | — | 0080-elements-1.js |
| boxSelected | 2559 | 1 | — | 0080-elements-1.js |
| insert | 2560 | 32 | — | 0080-elements-1.js |
| naturalKey | 2597 | 17 | — | 0080-elements-1.js |
| naturalMove | 2616 | 11 | — | 0080-elements-1.js |
| mlOn | 2634 | 1 | — | 0080-elements-1.js |
| mlLoad | 2635 | 10 | — | 0080-elements-1.js |
| mlSetup | 2646 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2675 | 1 | — | 0080-elements-1.js |
| mlFromField | 2678 | 12 | — | 0080-elements-1.js |
| mlChanged | 2691 | 12 | — | 0080-elements-1.js |
| mlTidy | 2706 | 5 | — | 0080-elements-1.js |
| mlWords | 2712 | 5 | — | 0080-elements-1.js |
| mlTeX | 2722 | 15 | — | 0080-elements-1.js |
| mlInsert | 2738 | 11 | — | 0080-elements-1.js |
| mlAction | 2750 | 9 | — | 0080-elements-1.js |
| action | 2759 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2849 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2967 | 14 | — | 0080-elements-1.js |
| autosize | 2981 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3003 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3010 | 15 | — | 0080-elements-1.js |
| revealX | 3025 | 15 | — | 0080-elements-1.js |
| focusExpr | 3040 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3058 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3090 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3106 | 7 | — | 0090-elements-2.js |
| normalizeField | 3113 | 7 | — | 0090-elements-2.js |
| noteField | 3130 | 9 | — | 0090-elements-2.js |
| stepField | 3139 | 13 | — | 0090-elements-2.js |
| syncTyping | 3154 | 1 | — | 0090-elements-2.js |
| exprChanged | 3155 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3176 | 1 | — | 0090-elements-2.js |
| updateMathView | 3180 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3210 | 8 | — | 0090-elements-2.js |
| mathMarks | 3221 | 9 | — | 0090-elements-2.js |
| naturalSource | 3233 | 8 | — | 0090-elements-2.js |
| revealAt | 3241 | 10 | — | 0090-elements-2.js |
| revealIn | 3252 | 5 | — | 0090-elements-2.js |
| inputNotes | 3290 | 86 | — | 0090-elements-2.js |
| withNotes | 3377 | 10 | — | 0090-elements-2.js |
| previewFor | 3389 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3416 | 9 | — | 0090-elements-2.js |
| previewRefs | 3428 | 9 | — | 0090-elements-2.js |
| runPreview | 3437 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3473 | 16 | — | 0090-elements-2.js |
| shownText | 3490 | 6 | — | 0090-elements-2.js |
| displayResult | 3496 | 6 | — | 0090-elements-2.js |
| copyResultText | 3504 | 5 | — | 0090-elements-2.js |
| latexOf | 3512 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3546 | 20 | — | 0090-elements-2.js |
| ungroupText | 3568 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3574 | 4 | — | 0090-elements-2.js |
| resultText | 3578 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3589 | 40 | — | 0090-elements-2.js |
| supText | 3642 | 1 | — | 0090-elements-2.js |
| topApprox | 3644 | 13 | — | 0090-elements-2.js |
| resultLines | 3658 | 7 | — | 0090-elements-2.js |
| hasUnits | 3666 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3672 | 7 | — | 0090-elements-2.js |
| numberNodes | 3682 | 41 | — | 0090-elements-2.js |
| plainInto | 3724 | 14 | — | 0090-elements-2.js |
| groupText | 3744 | 14 | — | 0090-elements-2.js |
| mathWords | 3762 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3826 | 8 | — | 0090-elements-2.js |
| mjLoad | 3840 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3860 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3897 | 7 | — | 0090-elements-2.js |
| showResult | 3904 | 20 | — | 0090-elements-2.js |
| showReply | 3924 | 1 | — | 0090-elements-2.js |
| fitLines | 3927 | 27 | — | 0090-elements-2.js |
| mathResult | 3960 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4101 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4102 | 6 | — | 0090-elements-2.js |
| endsOpen | 4109 | 1 | — | 0090-elements-2.js |
| localMessage | 4110 | 13 | — | 0090-elements-2.js |
| sayable | 4131 | 1 | — | 0090-elements-2.js |
| POLE | 4132 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4133 | 1 | — | 0090-elements-2.js |
| typedCall | 4135 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4146 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4159 | 1 | — | 0100-giac-1.js |
| casKind | 4160 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4179 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4191 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4201 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4211 | 10 | — | 0100-giac-1.js |
| casHint | 4222 | 13 | — | 0100-giac-1.js |
| casLoad | 4238 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4242 | 9 | — | 0100-giac-1.js |
| casFailText | 4253 | 1 | — | 0100-giac-1.js |
| casPlain | 4260 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4261 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4266 | 6 | — | 0100-giac-1.js |
| casSame | 4274 | 5 | — | 0100-giac-1.js |
| casNum | 4295 | 6 | — | 0100-giac-1.js |
| casClose | 4303 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4308 | 1 | — | 0100-giac-1.js |
| listOf | 4309 | 1 | — | 0100-giac-1.js |
| casCheck | 4310 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4418 | 5 | — | 0100-giac-1.js |
| casDefinite | 4428 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4480 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4512 | 23 | — | 0100-giac-1.js |
| topSplit | 4536 | 9 | — | 0100-giac-1.js |
| casAngled | 4551 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4557 | 12 | — | 0100-giac-1.js |
| casTry | 4569 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4704 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4723 | 65 | — | 0100-giac-1.js |
| topArgs | 4789 | 10 | — | 0100-giac-1.js |
| engineForm | 4803 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4804 | 75 | — | 0100-giac-1.js |
| exactAgain | 4890 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4901 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4938 | 15 | — | 0100-giac-1.js |
| quantityName | 4953 | 1 | — | 0100-giac-1.js |
| dimText | 4955 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4967 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4972 | 25 | — | 0100-giac-1.js |
| showPreview | 5005 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5017 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5018 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5019 | 36 | — | 0100-giac-1.js |
| inchHint | 5058 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5069 | 1 | — | 0100-giac-1.js |
| symbolNote | 5072 | 20 | — | 0100-giac-1.js |
| inchNote | 5092 | 11 | — | 0100-giac-1.js |
| cutMessage | 5104 | 6 | — | 0100-giac-1.js |
| commit | 5122 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5134 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5399 | 1 | — | 0100-giac-1.js |
| keptStale | 5400 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5402 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5406 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5413 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5457 | 19 | — | 0100-giac-1.js |
| releaseKept | 5478 | 31 | kept | 0100-giac-1.js |
| keptCut | 5514 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5562 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5585 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5595 | 16 | — | 0100-giac-1.js |
| definitionMade | 5611 | 27 | — | 0100-giac-1.js |
| setInput | 5638 | 8 | — | 0100-giac-1.js |
| hasAns | 5652 | 1 | — | 0110-giac-2.js |
| ansResolved | 5653 | 13 | — | 0110-giac-2.js |
| ansAgain | 5671 | 22 | ansLater | 0110-giac-2.js |
| announce | 5716 | 7 | — | 0110-giac-2.js |
| formBoxes | 5749 | 1 | — | 0110-giac-2.js |
| cfRow | 5751 | 1 | — | 0110-giac-2.js |
| cfCol | 5752 | 1 | — | 0110-giac-2.js |
| cfOp | 5753 | 1 | — | 0110-giac-2.js |
| cfBig | 5754 | 1 | — | 0110-giac-2.js |
| cfT | 5755 | 1 | — | 0110-giac-2.js |
| cfLbl | 5756 | 1 | — | 0110-giac-2.js |
| textWidth | 5856 | 1 | — | 0110-giac-2.js |
| cfTeX | 5858 | 1 | — | 0110-giac-2.js |
| renderTeX | 5859 | 4 | — | 0110-giac-2.js |
| scanBox | 5867 | 11 | — | 0110-giac-2.js |
| boxText | 5879 | 5 | — | 0110-giac-2.js |
| isName | 5884 | 1 | — | 0110-giac-2.js |
| asUnknown | 5887 | 5 | — | 0110-giac-2.js |
| formUnknown | 5895 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5897 | 9 | — | 0110-giac-2.js |
| formVar | 5907 | 5 | — | 0110-giac-2.js |
| formValue | 5912 | 10 | — | 0110-giac-2.js |
| eqNames | 5923 | 4 | — | 0110-giac-2.js |
| countEq | 5927 | 1 | — | 0110-giac-2.js |
| formProblems | 5929 | 36 | — | 0110-giac-2.js |
| formMissing | 5966 | 9 | — | 0110-giac-2.js |
| openForm | 5976 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6099 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6161 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6185 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6235 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6239 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6274 | 7 | — | 0110-giac-2.js |
| showCellPos | 6281 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6286 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6314 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6324 | 1 | — | 0110-giac-2.js |
| buildEquations | 6325 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6359 | 2 | — | 0110-giac-2.js |
| removeEquation | 6361 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6372 | 6 | — | 0110-giac-2.js |
| eqSide | 6379 | 5 | — | 0110-giac-2.js |
| solveExpr | 6384 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6398 | 4 | — | 0110-giac-2.js |
| closeForm | 6402 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6414 | 4 | — | 0110-giac-2.js |
| focusBox | 6421 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6430 | 11 | — | 0110-giac-2.js |
| formEnter | 6444 | 17 | — | 0110-giac-2.js |
| formChanged | 6461 | 67 | — | 0110-giac-2.js |
| revealResult | 6532 | 14 | — | 0110-giac-2.js |
| formInsert | 6547 | 17 | — | 0110-giac-2.js |
| formCalculate | 6564 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6597 | 8 | — | 0110-giac-2.js |
| formRestore | 6605 | 8 | — | 0110-giac-2.js |
| formRemember | 6614 | 19 | — | 0110-giac-2.js |
| keepDraft | 6636 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6641 | 5 | — | 0110-giac-2.js |
| formStep | 6647 | 14 | — | 0110-giac-2.js |
| formClear | 6661 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6672 | 23 | — | 0110-giac-2.js |
| matrixCells | 6696 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6706 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6719 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6736 | 11 | — | 0110-giac-2.js |
| pasteValue | 6749 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6757 | 10 | — | 0110-giac-2.js |
| pastedValues | 6768 | 12 | — | 0110-giac-2.js |
| pasteText | 6782 | 6 | — | 0110-giac-2.js |
| clipApi | 6791 | 1 | — | 0110-giac-2.js |
| clipShow | 6794 | 4 | — | 0110-giac-2.js |
| clipLook | 6798 | 8 | — | 0110-giac-2.js |
| clipPaste | 6806 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6819 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6886 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6895 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6924 | 27 | — | 0110-giac-2.js |
| parseBlock | 6951 | 17 | — | 0110-giac-2.js |
| formPaste | 6968 | 42 | — | 0110-giac-2.js |
| splitTop | 7012 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7023 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7066 | 8 | — | 0110-giac-2.js |
| hasX | 7080 | 1 | — | 0110-giac-2.js |
| hasVar | 7081 | 1 | — | 0110-giac-2.js |
| r6 | 7082 | 1 | — | 0110-giac-2.js |
| eqVars | 7083 | 4 | — | 0110-giac-2.js |
| formGraphable | 7087 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7107 | 11 | — | 0110-giac-2.js |
| around | 7118 | 1 | — | 0110-giac-2.js |
| pairText | 7119 | 1 | — | 0110-giac-2.js |
| formGraph | 7120 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7204 | 11 | — | 0120-giac-3.js |
| plotSystem | 7216 | 15 | — | 0120-giac-3.js |
| matrixRows | 7242 | 15 | — | 0120-giac-3.js |
| graphRoute | 7257 | 32 | — | 0120-giac-3.js |
| graphOf | 7289 | 23 | — | 0120-giac-3.js |
| graphLabel | 7313 | 2 | — | 0120-giac-3.js |
| plottable | 7320 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7329 | 1 | — | 0120-giac-3.js |
| beforeClose | 7331 | 4 | — | 0120-giac-3.js |
| selectBox | 7337 | 17 | — | 0120-giac-3.js |
| firstPart | 7356 | 5 | — | 0120-giac-3.js |
| referenceParts | 7374 | 1 | — | 0120-giac-3.js |
| referenceText | 7375 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7376 | 1 | — | 0120-giac-3.js |
| lineRefs | 7378 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7379 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7401 | 16 | — | 0120-giac-3.js |
| rowValue | 7447 | 7 | — | 0120-giac-3.js |
| insertText | 7457 | 7 | — | 0120-giac-3.js |
| wrapValue | 7464 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7478 | 7 | — | 0120-giac-3.js |
| roundHowText | 7486 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7492 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7517 | 4 | — | 0120-giac-3.js |
| halfUlp | 7522 | 5 | — | 0120-giac-3.js |
| keptValue | 7534 | 7 | — | 0120-giac-3.js |
| applyUnc | 7543 | 10 | — | 0120-giac-3.js |
| settlePM | 7557 | 1 | — | 0120-giac-3.js |
| settleUnc | 7562 | 21 | — | 0120-giac-3.js |
| pmRight | 7601 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7602 | 1 | — | 0120-giac-3.js |
| lossKind | 7603 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7618 | 1 | — | 0120-giac-3.js |
| lossFound | 7621 | 17 | — | 0120-giac-3.js |
| settleLoss | 7640 | 31 | — | 0120-giac-3.js |
| lossPreview | 7673 | 6 | — | 0120-giac-3.js |
| decParts | 7681 | 6 | — | 0120-giac-3.js |
| sigDigits | 7688 | 1 | — | 0120-giac-3.js |
| roundSig | 7690 | 12 | — | 0120-giac-3.js |
| decAgree | 7703 | 7 | — | 0120-giac-3.js |
| curPrecision | 7711 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7715 | 1 | — | 0120-giac-3.js |
| ansBack | 7731 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7749 | 1 | — | 0120-giac-3.js |
| bigGet | 7755 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7758 | 1 | — | 0120-giac-3.js |
| bigTried | 7759 | 1 | — | 0120-giac-3.js |
| hpGet | 7760 | 1 | — | 0120-giac-3.js |
| selUnc | 7764 | 5 | — | 0120-giac-3.js |
| lineUsable | 7770 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7772 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7776 | 5 | — | 0120-giac-3.js |
| refApprox | 7782 | 12 | — | 0120-giac-3.js |
| refineRefs | 7798 | 31 | — | 0120-giac-3.js |
| askExact | 7833 | 5 | — | 0120-giac-3.js |
| knowSure | 7840 | 17 | — | 0120-giac-3.js |
| sureRefs | 7858 | 1 | — | 0120-giac-3.js |
| lineAgain | 7864 | 1 | — | 0120-giac-3.js |
| bigExact | 7865 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7907 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7919 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7925 | 4 | — | 0120-giac-3.js |
| insertResult | 7930 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7968 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7977 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7979 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7985 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7986 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7994 | 1 | — | 0120-giac-3.js |
| renderHistory | 8002 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8041 | 4 | — | 0120-giac-3.js |
| drawOlder | 8045 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8060 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8064 | 12 | — | 0120-giac-3.js |
| historyItem | 8077 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8140 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8166 | 16 | — | 0120-giac-3.js |
| oneItems | 8188 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8189 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8190 | 11 | — | 0120-giac-3.js |
| oneLines | 8201 | 14 | — | 0120-giac-3.js |
| edgeFade | 8217 | 6 | — | 0120-giac-3.js |
| fadeSel | 8227 | 1 | — | 0120-giac-3.js |
| fadesIn | 8228 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8241 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8250 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8276 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8327 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8328 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8336 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8370 | 92 | — | 0120-giac-3.js |
| functionOfX | 8465 | 8 | — | 0120-giac-3.js |
| outerParens | 8474 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8493 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8552 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8562 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8572 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8585 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8589 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8601 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8613 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8636 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8642 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8643 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8650 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8679 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8680 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8684 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8704 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8817 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8864 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9053 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9118 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9150 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9170 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10282 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10294 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10317 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10320 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10324 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10341 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10346 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10358 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10369 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10431 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10470 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10590 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10632 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10639 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10640 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10653 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10654 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10655 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10661 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10687 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10695 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10761 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10803 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10812 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10821 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10830 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10840 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10854 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10870 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10875 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10887 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10888 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10889 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10891 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10894 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10901 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10913 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10914 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10916 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10925 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10928 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10939 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10940 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10957 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10973 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10988 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11002 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11003 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11005 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11052 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11070 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11078 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11099 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11100 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11111 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11124 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11158 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11172 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11326 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11335 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11353 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11362 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11383 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11389 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11410 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11416 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11426 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11441 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11473 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11478 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11517 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11546 | 17 | — | 0150-a-line-of-the.js |
| panel | 11565 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11610 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11677 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11685 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11706 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11711 | 14 | — | 0160-examples.js |
| runStarter | 11725 | 6 | nextOpts | 0160-examples.js |
| useExample | 11875 | 5 | — | 0160-examples.js |
| openExamples | 11880 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11914 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 11950 | 7 | — | 0170-catalogs.js |
| catName | 11994 | 1 | — | 0170-catalogs.js |
| openCatalog | 12113 | 73 | — | 0170-catalogs.js |
| localName | 12191 | 6 | — | 0170-catalogs.js |
| catalogRow | 12197 | 33 | — | 0170-catalogs.js |
| functionTemplate | 12232 | 11 | — | 0170-catalogs.js |
| useItem | 12243 | 5 | — | 0170-catalogs.js |
| unitText | 12285 | 5 | — | 0170-catalogs.js |
| loadSugData | 12290 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12297 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12325 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12341 | 15 | — | 0170-catalogs.js |
| unitsIn | 12358 | 14 | — | 0170-catalogs.js |
| unitNote | 12372 | 1 | — | 0170-catalogs.js |
| conversionChips | 12374 | 13 | — | 0170-catalogs.js |
| nameChips | 12389 | 40 | — | 0170-catalogs.js |
| unitCategory | 12430 | 4 | — | 0170-catalogs.js |
| showSuggest | 12434 | 11 | — | 0170-catalogs.js |
| applySuggest | 12446 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12467 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12509 | 62 | — | 0170-catalogs.js |
| argContext | 12577 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12595 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12631 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12659 | 1 | — | 0180-plot.js |
| topParts | 12661 | 12 | — | 0180-plot.js |
| topEquals | 12674 | 9 | — | 0180-plot.js |
| lineItems | 12686 | 28 | — | 0180-plot.js |
| equal2dKey | 12718 | 1 | — | 0180-plot.js |
| equal2dFor | 12719 | 9 | — | 0180-plot.js |
| plotItems | 12728 | 7 | — | 0180-plot.js |
| itemDefines | 12738 | 1 | — | 0180-plot.js |
| boxKind | 12752 | 1 | — | 0180-plot.js |
| tRange | 12754 | 1 | — | 0180-plot.js |
| sampleCurve | 12756 | 27 | — | 0180-plot.js |
| marchCells | 12785 | 48 | — | 0180-plot.js |
| gridAxis | 12833 | 1 | — | 0180-plot.js |
| computeImplicit | 12835 | 50 | — | 0180-plot.js |
| implicitWindow | 12886 | 8 | — | 0180-plot.js |
| shownExpr | 12897 | 1 | — | 0180-plot.js |
| setItems | 12898 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12939 | 1 | — | 0190-sliders.js |
| sliderLetters | 12941 | 13 | — | 0190-sliders.js |
| withSliders | 12955 | 4 | — | 0190-sliders.js |
| sliderOf | 12962 | 9 | — | 0190-sliders.js |
| sliderSet | 12971 | 5 | — | 0190-sliders.js |
| sliderValues | 12976 | 5 | — | 0190-sliders.js |
| sliderShown | 12981 | 1 | — | 0190-sliders.js |
| sliderBox | 12984 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13110 | 22 | — | 0190-sliders.js |
| sliderGif | 13134 | 39 | — | 0190-sliders.js |
| frameWithBand | 13174 | 12 | — | 0190-sliders.js |
| closedCurve | 13188 | 6 | — | 0190-sliders.js |
| selfCrossings | 13200 | 35 | — | 0190-sliders.js |
| crossesItself | 13235 | 38 | — | 0190-sliders.js |
| overlapShare | 13276 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13312 | 1 | — | 0190-sliders.js |
| curveValue | 13313 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13329 | 23 | — | 0190-sliders.js |
| computeCurves | 13352 | 12 | — | 0190-sliders.js |
| curvesBox | 13365 | 8 | — | 0190-sliders.js |
| drawCurves | 13373 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13393 | 10 | — | 0190-sliders.js |
| openPlot | 13403 | 200 | — | 0190-sliders.js |
| openPlotWith | 13611 | 30 | — | 0190-sliders.js |
| askEngine | 13647 | 4 | — | 0190-sliders.js |
| numValue | 13655 | 4 | — | 0190-sliders.js |
| exactText | 13660 | 4 | — | 0190-sliders.js |
| applyPending | 13665 | 45 | — | 0190-sliders.js |
| compute | 13710 | 92 | — | 0190-sliders.js |
| autoView | 13802 | 50 | — | 0190-sliders.js |
| ctlRoom | 13853 | 4 | — | 0190-sliders.js |
| withoutRoom | 13858 | 5 | — | 0190-sliders.js |
| gifRoom | 13864 | 5 | — | 0190-sliders.js |
| niceStep | 13869 | 6 | — | 0190-sliders.js |
| engineNum | 13876 | 3 | — | 0190-sliders.js |
| fmt | 13880 | 7 | — | 0190-sliders.js |
| gridValues | 13889 | 8 | — | 0190-sliders.js |
| viewOk | 13898 | 4 | — | 0190-sliders.js |
| draw | 13902 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14013 | 27 | — | 0190-sliders.js |
| shortValue | 14042 | 10 | — | 0190-sliders.js |
| zoom | 14052 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14083 | 134 | — | 0190-sliders.js |
| showPoint | 14217 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14243 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14292 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14293 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14298 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14314 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14318 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14319 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14334 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14363 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14373 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14394 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14453 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14462 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14473 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14484 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14495 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14520 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14535 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14556 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14563 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14570 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14589 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14609 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14622 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14651 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14656 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14669 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14679 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14698 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14721 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14727 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14735 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14754 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14785 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14797 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14810 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14812 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14817 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14823 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14824 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14826 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14827 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14834 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14852 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14879 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14947 | 56 | — | 0230-area.js |
| syncAreaBox | 15004 | 8 | — | 0230-area.js |
| setAreaOpen | 15014 | 11 | — | 0230-area.js |
| revToggled | 15027 | 11 | — | 0230-area.js |
| revFailed | 15046 | 6 | — | 0230-area.js |
| revLit | 15052 | 1 | — | 0230-area.js |
| revTo3d | 15053 | 25 | — | 0230-area.js |
| revHint | 15080 | 13 | — | 0230-area.js |
| revReady | 15095 | 7 | — | 0230-area.js |
| buildShapes | 15106 | 27 | — | 0230-area.js |
| buildShapes2d | 15133 | 1 | — | 0230-area.js |
| drawShape2d | 15136 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15147 | 19 | — | 0230-area.js |
| areaG | 15166 | 1 | — | 0230-area.js |
| areaTyped | 15170 | 1 | — | 0230-area.js |
| areaPairChanged | 15171 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15238 | 16 | — | 0230-area.js |
| findCrossings | 15258 | 34 | — | 0230-area.js |
| crossingsOver | 15295 | 12 | — | 0230-area.js |
| niceNumber | 15309 | 14 | — | 0230-area.js |
| short | 15323 | 1 | — | 0230-area.js |
| numberPart | 15325 | 4 | — | 0230-area.js |
| splitRoots | 15330 | 8 | — | 0230-area.js |
| computeArea | 15341 | 10 | — | 0230-area.js |
| areaKey | 15352 | 4 | — | 0230-area.js |
| showAreaMode | 15356 | 7 | — | 0230-area.js |
| setAreaMode | 15363 | 11 | — | 0230-area.js |
| revealArea | 15375 | 9 | — | 0230-area.js |
| computeAreaOnly | 15385 | 75 | — | 0230-area.js |
| seriesY | 15462 | 11 | — | 0230-area.js |
| drawArea | 15473 | 88 | — | 0230-area.js |
| fmtK | 15562 | 5 | — | 0230-area.js |
| revState | 15568 | 4 | — | 0230-area.js |
| revUndoable | 15572 | 12 | — | 0230-area.js |
| revRestore | 15584 | 7 | — | 0230-area.js |
| revOpen | 15592 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15611 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15612 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15614 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15619 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15631 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15634 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15648 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15682 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15689 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15697 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15717 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15727 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15731 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15786 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15788 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15926 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15953 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16034 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16178 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16210 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16223 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16239 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16240 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16242 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16254 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16267 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16274 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16278 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16289 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16495 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16512 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16678 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16696 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16699 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16723 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16743 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16750 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16775 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16788 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16854 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16968 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17003 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17016 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17046 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17068 | 1 | — | 0260-volume.js |
| shapeTo3d | 17070 | 7 | — | 0260-volume.js |
| buildVolume3d | 17077 | 143 | — | 0260-volume.js |
| volumeAuto | 17222 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17234 | 6 | — | 0260-volume.js |
| drawSphere | 17242 | 25 | — | 0260-volume.js |
| clearVolume | 17268 | 8 | — | 0260-volume.js |
| setVolumeShade | 17278 | 15 | — | 0260-volume.js |
| solidNow | 17301 | 7 | — | 0260-volume.js |
| showSolidValues | 17308 | 17 | — | 0260-volume.js |
| solidRefresh | 17326 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17331 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17338 | 30 | — | 0260-volume.js |
| volumeSetup | 17369 | 10 | — | 0260-volume.js |
| realRegion | 17389 | 10 | — | 0260-volume.js |
| findRealRegion | 17399 | 58 | — | 0260-volume.js |
| signChanges | 17458 | 9 | — | 0260-volume.js |
| polar | 17467 | 1 | — | 0260-volume.js |
| regionExpr | 17470 | 6 | — | 0260-volume.js |
| regionNumeric | 17478 | 10 | — | 0260-volume.js |
| regionDigits | 17489 | 1 | — | 0260-volume.js |
| regionExact | 17495 | 1 | — | 0260-volume.js |
| regionIntegral | 17498 | 9 | — | 0260-volume.js |
| aboutValue | 17508 | 1 | — | 0260-volume.js |
| computeVolume | 17511 | 32 | — | 0260-volume.js |
| encOffer | 17546 | 9 | — | 0260-volume.js |
| computeSurface | 17557 | 64 | — | 0260-volume.js |
| encD | 17644 | 1 | — | 0260-volume.js |
| encGrid | 17646 | 5 | — | 0260-volume.js |
| encParts | 17652 | 22 | — | 0260-volume.js |
| encEdge | 17676 | 14 | — | 0260-volume.js |
| nearSimples | 17691 | 12 | — | 0260-volume.js |
| nearSimple | 17703 | 1 | — | 0260-volume.js |
| shiftSq | 17705 | 1 | — | 0260-volume.js |
| encValues | 17707 | 1 | — | 0260-volume.js |
| encRound | 17709 | 39 | — | 0260-volume.js |
| encRect | 17750 | 33 | — | 0260-volume.js |
| encSum | 17785 | 28 | — | 0260-volume.js |
| encNumeric | 17815 | 6 | — | 0260-volume.js |
| encText | 17822 | 12 | — | 0260-volume.js |
| encExpr | 17836 | 13 | — | 0260-volume.js |
| encIntegral | 17851 | 20 | — | 0260-volume.js |
| encRegion | 17874 | 34 | — | 0260-volume.js |
| computeEnclosed | 17909 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17999 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18000 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18013 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18025 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18046 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18048 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18147 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18219 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18236 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18236 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18238 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18245 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18260 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18268 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18274 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18308 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18318 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18330 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18414 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18420 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18429 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18502 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18504 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18513 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18538 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18569 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18635 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18655 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18668 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18679 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18680 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18686 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18736 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18737 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18743 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18767 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18776 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18807 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18814 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18817 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18824 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18842 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18846 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18869 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18876 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18881 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18882 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19065 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19078 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19128 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19136 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19152 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19186 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19204 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19205 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19212 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19218 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19230 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19235 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19250 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19269 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19290 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19340 | 10 | — | 0290-3d-plot-1.js |
| labText | 19351 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19354 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19355 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19366 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19381 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19386 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19405 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19420 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19449 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19451 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19453 | 1 | — | 0290-3d-plot-1.js |
| digits | 19455 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19465 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19469 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19476 | 29 | — | 0290-3d-plot-1.js |
| digText | 19506 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19515 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19517 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19519 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19523 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19535 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19615 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19624 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19640 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19647 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19816 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19843 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19872 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19893 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19905 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19918 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19931 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19991 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19994 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20023 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20101 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20132 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20174 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20220 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20227 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20233 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20242 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20247 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20253 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20254 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20255 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20259 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20260 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20261 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20269 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20321 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20345 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20402 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20432 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20463 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20487 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20494 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20549 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20556 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20767 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20786 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20829 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20832 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20833 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20835 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20839 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20845 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20960 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21009 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21029 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21164 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21177 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21234 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21355 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21520 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21563 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21763 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21784 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21786 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21797 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21816 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21847 | 1 | — | 0310-3d-plot-3.js |
| pp | 21849 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21852 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21859 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21869 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21876 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21914 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21954 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21962 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21969 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21999 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22001 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22008 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22025 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22039 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22114 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22229 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22299 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22328 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22381 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22406 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22465 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22477 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22729 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22733 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23516 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23529 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23550 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23581 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23801 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23802 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23804 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23814 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23820 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23826 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23838 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23884 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23898 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23918 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23941 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23965 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23986 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24001 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24021 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24046 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24056 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24079 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24092 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24118 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24647 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24653 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24655 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24674 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24732 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24736 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24742 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24750 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24762 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24964 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24967 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24972 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24998 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25005 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25017 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25026 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25046 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25069 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25075 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25079 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25098 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25136 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25180 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25214 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25216 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25217 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25223 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25225 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25237 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25250 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25262 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25273 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25292 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25305 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25327 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25334 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25346 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25351 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25396 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25424 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25439 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25476 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25544 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25757 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25782 | 14 | — | 0380-user-definitions.js |
| noteNames | 25797 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25813 | 26 | — | 0380-user-definitions.js |
| renameDef | 25843 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25852 | 1 | — | 0380-user-definitions.js |
| openDefs | 25853 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26000 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26008 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26027 | 9 | — | 0390-exchange-rates.js |
| openRates | 26036 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26070 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26080 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26081 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26090 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26101 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26111 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26155 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26176 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26188 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26201 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26214 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26215 | 28 | — | 0400-history-search-selection.js |
| selKey | 26248 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26249 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26273 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26298 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26306 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26334 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26342 | 12 | — | 0400-history-search-selection.js |
| selMore | 26354 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26427 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26432 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26444 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26445 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26461 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26470 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26495 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26520 | 12 | — | 0410-memory-keys.js |
| showMemory | 26532 | 6 | — | 0410-memory-keys.js |
| memOp | 26544 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26561 | 3 | — | 0410-memory-keys.js |
| memAdd | 26564 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26614 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26631 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26641 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26647 | 5 | — | 0420-what-is-new.js |
| closeNews | 26654 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26655 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26700 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26723 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26724 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26727 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26738 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26740 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26769 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26779 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26784 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26793 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26843 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26845 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26861 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26870 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26879 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26897 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26919 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26937 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26946 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26963 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26966 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26972 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26981 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26991 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27002 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27026 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27047 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27048 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27062 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27068 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27074 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27089 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27193 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27200 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27228 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27234 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27243 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27250 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27259 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27264 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27269 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27270 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27271 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27280 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27285 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27296 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27303 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27327 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27330 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27347 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27378 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27385 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27388 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27391 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27395 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27406 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27425 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27643 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27661 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27663 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27671 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27674 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27683 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27690 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27697 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27725 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27726 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27730 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27742 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27756 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27818 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27851 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27940 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27953 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27986 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28049 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28051 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28087 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28094 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28096 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28097 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28100 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28102 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28105 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28108 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28115 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28120 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28133 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28143 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28147 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28208 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28218 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28228 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28331 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28406 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28456 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28529 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28569 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28574 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28580 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28638 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28645 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28647 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28671 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28675 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28721 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28740 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28746 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28752 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28798 | 1 | — | 0450-conversion.js |
| fuelFrom | 28799 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28802 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28821 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28823 | 5 | — | 0460-statistics-1.js |
| statNum | 28829 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28844 | 5 | — | 0460-statistics-1.js |
| statVal | 28853 | 4 | — | 0460-statistics-1.js |
| statPlain | 28865 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28876 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28888 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28900 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28913 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28920 | 4 | — | 0460-statistics-1.js |
| statMedian | 28930 | 1 | — | 0460-statistics-1.js |
| statSum | 28934 | 5 | — | 0460-statistics-1.js |
| statOne | 28940 | 17 | — | 0460-statistics-1.js |
| allSame | 28960 | 1 | — | 0460-statistics-1.js |
| statLine | 28963 | 17 | — | 0460-statistics-1.js |
| statR2 | 28982 | 10 | — | 0460-statistics-1.js |
| statModels | 28993 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29112 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29122 | 14 | — | 0460-statistics-1.js |
| slipKey | 29164 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29166 | 155 | — | 0460-statistics-1.js |
| importDecode | 29336 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29353 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29374 | 7 | — | 0460-statistics-1.js |
| importParse | 29382 | 33 | — | 0460-statistics-1.js |
| importFailText | 29415 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29426 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29441 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29516 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29540 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29546 | 2 | — | 0460-statistics-1.js |
| noteWord | 29550 | 1 | — | 0460-statistics-1.js |
| noteUses | 29552 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29566 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30242 | 9 | — | 0460-statistics-1.js |
| DISTS | 30252 | 7 | — | 0460-statistics-1.js |
| distCheck | 30261 | 7 | — | 0460-statistics-1.js |
| distPdf | 30269 | 14 | — | 0460-statistics-1.js |
| distMoments | 30304 | 7 | — | 0470-statistics-2.js |
| distRange | 30311 | 8 | — | 0470-statistics-2.js |
| distExpr | 30325 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30342 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30385 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30413 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30429 | 8 | — | 0470-statistics-2.js |
| tickNum | 30437 | 1 | — | 0470-statistics-2.js |
| binStep | 30441 | 10 | — | 0470-statistics-2.js |
| statPoly | 30452 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30473 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30475 | 1 | — | 0470-statistics-2.js |
| statsNow | 30481 | 1 | — | 0470-statistics-2.js |
| statsWith | 30488 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30500 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30523 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30537 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31275 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31652 | 1 | — | 0480-tools-1.js |
| toolMatches | 31653 | 6 | — | 0480-tools-1.js |
| toolTexts | 31664 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31677 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31686 | 4 | — | 0480-tools-1.js |
| toolMoment | 31695 | 1 | — | 0480-tools-1.js |
| toolCopy | 31696 | 1 | — | 0480-tools-1.js |
| toolKeep | 31697 | 1 | — | 0480-tools-1.js |
| toolMemo | 31699 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31700 | 1 | — | 0480-tools-1.js |
| itApi | 31701 | 8 | — | 0480-tools-1.js |
| loadCAD | 31710 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31716 | 4 | — | 0480-tools-1.js |
| cadApi | 31720 | 12 | — | 0480-tools-1.js |
| openCAD | 31732 | 4 | — | 0480-tools-1.js |
| pickCad | 31738 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31763 | 8 | — | 0480-tools-1.js |
| cadArrived | 31771 | 26 | — | 0480-tools-1.js |
| loadAR | 31798 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31801 | 4 | — | 0480-tools-1.js |
| arApi | 31807 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31814 | 3 | — | 0480-tools-1.js |
| loadTech | 31820 | 4 | — | 0480-tools-1.js |
| jsonOf | 31824 | 1 | — | 0480-tools-1.js |
| techApi | 31825 | 23 | — | 0480-tools-1.js |
| openTech | 31848 | 3 | — | 0480-tools-1.js |
| addToolLine | 31853 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31867 | 1 | — | 0480-tools-1.js |
| itKindOf | 31872 | 15 | — | 0480-tools-1.js |
| itWork | 31887 | 4 | — | 0480-tools-1.js |
| itPreview | 31892 | 8 | — | 0480-tools-1.js |
| itCommit | 31901 | 8 | — | 0480-tools-1.js |
| updateItBand | 31912 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31928 | 3 | — | 0480-tools-1.js |
| useTool | 31931 | 11 | — | 0480-tools-1.js |
| toolRow | 31942 | 5 | — | 0480-tools-1.js |
| openTools | 31947 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32013 | 2 | — | 0480-tools-1.js |
| PV | 32016 | 23 | — | 0480-tools-1.js |
| PHYS | 32041 | 144 | — | 0480-tools-1.js |
| sigDigits | 32186 | 8 | — | 0480-tools-1.js |
| sigRound | 32196 | 13 | — | 0480-tools-1.js |
| unitShow | 32210 | 1 | — | 0480-tools-1.js |
| supNum | 32211 | 1 | — | 0480-tools-1.js |
| unitDim | 32214 | 8 | — | 0480-tools-1.js |
| physValue | 32224 | 11 | — | 0480-tools-1.js |
| physParse | 32236 | 6 | — | 0480-tools-1.js |
| physSolve | 32243 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32283 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32484 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32485 | 1 | — | 0480-tools-1.js |
| prRng | 32488 | 5 | — | 0480-tools-1.js |
| prGcd | 32493 | 1 | — | 0480-tools-1.js |
| prQ | 32494 | 1 | — | 0480-tools-1.js |
| prQtext | 32495 | 1 | — | 0480-tools-1.js |
| prPoly | 32498 | 9 | — | 0480-tools-1.js |
| prMake | 32508 | 75 | — | 0480-tools-1.js |
| prSteps | 32584 | 1 | — | 0480-tools-1.js |
| prAsk | 32585 | 6 | — | 0480-tools-1.js |
| prAnswer | 32592 | 8 | — | 0480-tools-1.js |
| prParts | 32601 | 7 | — | 0480-tools-1.js |
| prJudge | 32609 | 23 | — | 0480-tools-1.js |
| prHint | 32633 | 11 | — | 0480-tools-1.js |
| prRedo | 32644 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32645 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32646 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32650 | 2 | — | 0480-tools-1.js |
| prIsIT | 32652 | 1 | — | 0480-tools-1.js |
| prSub | 32653 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32654 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32655 | 76 | — | 0480-tools-1.js |
| prAskIT | 32731 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32757 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32769 | 18 | — | 0480-tools-1.js |
| prHintIT | 32788 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32816 | 32 | — | 0480-tools-1.js |
| itGoName | 32964 | 6 | — | 0490-tools-2.js |
| itGo | 32970 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32975 | 23 | — | 0490-tools-2.js |
| openITIndex | 32998 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33012 | 13 | — | 0490-tools-2.js |
| prPrint | 33025 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33035 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33145 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33229 | 1 | — | 0490-tools-2.js |
| cardOf | 33238 | 1 | — | 0490-tools-2.js |
| levelName | 33239 | 1 | — | 0490-tools-2.js |
| openLearn | 33240 | 30 | — | 0490-tools-2.js |
| cardGraph | 33271 | 34 | — | 0490-tools-2.js |
| cardExample | 33309 | 18 | — | 0490-tools-2.js |
| cardSection | 33327 | 1 | — | 0490-tools-2.js |
| symLearned | 33344 | 1 | — | 0490-tools-2.js |
| symDictInto | 33345 | 26 | — | 0490-tools-2.js |
| symExample | 33375 | 7 | — | 0490-tools-2.js |
| symSlider | 33383 | 25 | — | 0490-tools-2.js |
| openSymCard | 33409 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33436 | 33 | — | 0490-tools-2.js |
| openCard | 33470 | 34 | — | 0490-tools-2.js |
| autoArgs | 33505 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33515 | 27 | — | 0490-tools-2.js |
| keyWhere | 33546 | 8 | — | 0490-tools-2.js |
| howShown | 33554 | 1 | — | 0490-tools-2.js |
| howGo | 33555 | 1 | — | 0490-tools-2.js |
| howRow | 33556 | 9 | — | 0490-tools-2.js |
| cardForLine | 33566 | 24 | — | 0490-tools-2.js |
| cardKeys | 33591 | 1 | — | 0490-tools-2.js |
| cardHow | 33596 | 7 | — | 0490-tools-2.js |
| lsE | 33604 | 1 | — | 0490-tools-2.js |
| lsS | 33605 | 1 | — | 0490-tools-2.js |
| lessonFill | 33616 | 10 | — | 0490-tools-2.js |
| prHow | 33627 | 1 | — | 0490-tools-2.js |
| unitSheet | 33630 | 10 | — | 0490-tools-2.js |
| newestLine | 33643 | 1 | — | 0490-tools-2.js |
| openToolId | 33644 | 1 | — | 0490-tools-2.js |
| open3dTry | 33645 | 7 | — | 0490-tools-2.js |
| needLine | 33652 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33653 | 36 | — | 0490-tools-2.js |
| openAppCard | 33689 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33708 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33713 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33721 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33733 | 8 | — | 0500-lists.js |
| openLists | 33741 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33751 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33815 | 2 | — | 0510-result-actions.js |
| copyActs | 33817 | 1 | — | 0510-result-actions.js |
| valueSheet | 33818 | 6 | — | 0510-result-actions.js |
| resultSheet | 33827 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33841 | 7 | — | 0510-result-actions.js |
| keepResult | 33853 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34025 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34230 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34270 | 1 | — | 0520-settings.js |
| updateChips | 34271 | 12 | — | 0520-settings.js |
| fitBar | 34289 | 8 | — | 0520-settings.js |
| fitEntry | 34307 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34323 | 10 | — | 0520-settings.js |
| precisionSheet | 34334 | 14 | — | 0520-settings.js |
| cycle | 34348 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34374 | 5 | — | 0530-about.js |
| shareApp | 34380 | 6 | — | 0530-about.js |
| sendFeedback | 34388 | 9 | — | 0530-about.js |
| openAbout | 34397 | 51 | — | 0530-about.js |
| loadLicenses | 34449 | 10 | — | 0530-about.js |
| openLicenses | 34459 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34489 | 1 | — | 0540-pro.js |
| proPrompt | 34495 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34532 | 5 | — | 0540-pro.js |
| openTerms | 34540 | 1 | — | 0540-pro.js |
| cautionLine | 34546 | 4 | — | 0540-pro.js |
| joinSentences | 34551 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34556 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34568 | 1 | — | 0540-pro.js |
| PRO_LINE | 34570 | 24 | — | 0540-pro.js |
| PRO_INFO | 34595 | 32 | — | 0540-pro.js |
| proFeatures | 34631 | 7 | — | 0540-pro.js |
| proIco | 34661 | 6 | — | 0540-pro.js |
| freeFeatures | 34668 | 6 | — | 0540-pro.js |
| openPro | 34674 | 7 | — | 0540-pro.js |
| proStrip | 34685 | 18 | — | 0540-pro.js |
| fillPro | 34703 | 78 | — | 0540-pro.js |
| buyPro | 34781 | 4 | — | 0540-pro.js |
| restorePro | 34785 | 5 | — | 0540-pro.js |
| proChanged | 34791 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34807 | 30 | — | 0550-export.js |
| plainNumber | 34842 | 4 | — | 0550-export.js |
| clearHistImport | 34854 | 4 | histImport | 0550-export.js |
| importHistory | 34858 | 6 | histImport | 0550-export.js |
| csvContext | 34879 | 6 | — | 0550-export.js |
| readContext | 34885 | 13 | — | 0550-export.js |
| mapSnapshot | 34898 | 1 | — | 0550-export.js |
| fitFormOk | 34903 | 1 | — | 0550-export.js |
| histArith | 34909 | 28 | — | 0550-export.js |
| histValueOk | 34937 | 1 | — | 0550-export.js |
| histDec | 34945 | 1 | — | 0550-export.js |
| histKindCell | 34953 | 1 | — | 0550-export.js |
| histValueCell | 34960 | 1 | — | 0550-export.js |
| histSolFits | 34963 | 9 | — | 0550-export.js |
| histValueFits | 34975 | 21 | — | 0550-export.js |
| histToolFromFile | 35000 | 15 | — | 0550-export.js |
| histKeyExpr | 35016 | 1 | — | 0550-export.js |
| histFromComma | 35018 | 7 | — | 0550-export.js |
| histFromFile | 35029 | 6 | — | 0550-export.js |
| histExprFromFile | 35038 | 4 | — | 0550-export.js |
| histMinute | 35044 | 1 | — | 0550-export.js |
| histFileSame | 35057 | 23 | — | 0550-export.js |
| histAnswerKey | 35083 | 6 | — | 0550-export.js |
| histSameLine | 35092 | 2 | — | 0550-export.js |
| renumberRead | 35098 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35113 | 6 | — | 0550-export.js |
| parseHistoryFile | 35120 | 91 | — | 0550-export.js |
| histCsvKey | 35236 | 1 | — | 0550-export.js |
| readHistoryFile | 35245 | 85 | histPinned | 0550-export.js |
| historyFileText | 35334 | 1 | — | 0550-export.js |
| exportHistory | 35337 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35368 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35373 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35381 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35391 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35397 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35406 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35424 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35454 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35477 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35484 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35519 | 7 | — | 0570-back-pause.js |
| resetKeys | 35530 | 5 | — | 0570-back-pause.js |
| resetSheet | 35535 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35560 | 12 | — | 0570-back-pause.js |
| undoReady | 35574 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35578 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35580 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35583 | 7 | — | 0570-back-pause.js |
| resetAll | 35590 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35620 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35629 | 23 | — | 0570-back-pause.js |
| defsOf | 35652 | 1 | — | 0570-back-pause.js |
| namesGone | 35654 | 10 | — | 0570-back-pause.js |
| putBackLater | 35667 | 7 | — | 0570-back-pause.js |
| lostSheet | 35676 | 10 | — | 0570-back-pause.js |
| resetUndo | 35686 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35747 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35756 | 4 | — | 0570-back-pause.js |
| plainObj | 35760 | 1 | — | 0570-back-pause.js |
| keptInner | 35762 | 1 | — | 0570-back-pause.js |
| nameOk | 35764 | 1 | — | 0570-back-pause.js |
| textOk | 35765 | 1 | — | 0570-back-pause.js |
| defVarOk | 35766 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35767 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35770 | 2 | — | 0570-back-pause.js |
| backupValue | 35773 | 56 | — | 0570-back-pause.js |
| backupCheck | 35832 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35881 | 4 | — | 0570-back-pause.js |
| utf8Size | 35906 | 10 | — | 0570-back-pause.js |
| megabytes | 35916 | 1 | — | 0570-back-pause.js |
| groupedInt | 35917 | 1 | — | 0570-back-pause.js |
| backupOver | 35919 | 35 | — | 0570-back-pause.js |
| backupData | 35955 | 24 | — | 0570-back-pause.js |
| backupExport | 35979 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36016 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36030 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36048 | 13 | — | 0570-back-pause.js |
| backupArrived | 36062 | 7 | — | 0570-back-pause.js |
| backupSheet | 36070 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36100 | 1 | — | 0570-back-pause.js |
| defineEach | 36102 | 12 | — | 0570-back-pause.js |
| backupApply | 36114 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36163 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36164 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36197 | 3 | — | 0580-boot.js |
| activeSkin | 36200 | 1 | — | 0580-boot.js |
| skinFace | 36202 | 6 | — | 0580-boot.js |
| openSettingAt | 36209 | 8 | — | 0580-boot.js |
| openThemes | 36218 | 5 | — | 0580-boot.js |
| closeSkinTip | 36228 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36229 | 21 | skinTip | 0580-boot.js |
| tellBars | 36253 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36263 | 7 | — | 0580-boot.js |
| addKeyHint | 36271 | 4 | — | 0580-boot.js |
| syncKeyHints | 36275 | 6 | — | 0580-boot.js |
| fitKeyHints | 36283 | 13 | — | 0580-boot.js |
| applyTheme | 36297 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36328 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36352 | 20 | — | 0580-boot.js |
| chooseLanguage | 36375 | 5 | — | 0580-boot.js |
| langAutoLabel | 36381 | 5 | — | 0580-boot.js |
| langAutoNote | 36386 | 1 | — | 0580-boot.js |
| setLanguage | 36387 | 25 | — | 0580-boot.js |
| boot | 36436 | 29 | — | 0580-boot.js |
| startupMark | 36470 | 8 | — | 0580-boot.js |
| startEngine | 36478 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
