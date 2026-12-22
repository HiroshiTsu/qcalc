# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,636、ページの関数の一番上の関数 1,607、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22795 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30599 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29628 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24180 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22539 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5201 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27487 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25606 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34126 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16351 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13470 | 200 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31351 | 196 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| liquidPaint | 21625 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24824 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32384 | 193 | tools | 0480-tools-1.js |
| openWhole | 8931 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18944 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20618 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19709 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16574 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21417 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29228 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11239 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25915 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32142 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17139 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16096 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15850 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14150 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21091 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11401 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1564 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2553 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27720 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1438 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10673 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1571 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2059 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2294 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26088 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8068 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2518 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26216 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29501 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1568 | 47 | 2 | keepLine, releaseKept |
| histSel | 1546 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1573 | 7 | 2 | liveCell, liveCellOff |
| page | 1855 | 7 | 2 | setPage, settingsChanged |
| sugData | 12326 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36263 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1546 | 4 | 2 | closeNews, showNews |
| memory | 1548 | 4 | 2 | memAdd, memOp |
| fromBand | 1574 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 502 | 3 | 2 | ansAgain, ansBack |
| committing | 5178 | 3 | 2 | commit, commitWork |
| stopping | 5178 | 3 | 2 | commit, commitWork |
| skinTip | 36328 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1546 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1573 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1644 | 2 | 2 | autoFold, foldKeys |
| refitT | 670 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 751 | 1 | 2 | openSettings, saveSettings |
| livePending | 1572 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5178 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11772 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12326 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34952 | 1 | 2 | clearHistImport, importHistory |
| S | 719 | 79 | 1 | openSettings |
| NF | 790 | 45 | 1 | applyNumFmt |
| commaMode | 790 | 35 | 1 | applyNumFmt |
| engineReady | 3190 | 11 | 1 | startEngine |
| ansNos | 1455 | 8 | 1 | setAnsNos |
| PRO | 1014 | 6 | 1 | proChanged |
| keysFolded | 2103 | 6 | 1 | foldKeys |
| dualKeys | 2059 | 5 | 1 | applyDualKeys |
| histTouching | 1587 | 4 | 1 | histTouchEnd |
| rpnKeys | 2014 | 4 | 1 | buildKeypad |
| digitsSeen | 26931 | 4 | 1 | digitsMark |
| histReveal | 1577 | 3 | 1 | revealHistLine |
| pinch | 1704 | 3 | 1 | bindPinch |
| engineName | 34465 | 3 | 1 | startEngine |
| toastTimer | 339 | 2 | 1 | toast |
| ansFromPage | 512 | 2 | 1 | setAnsFromPage |
| liveRes | 1572 | 2 | 1 | showPreview |
| progEl | 2231 | 2 | 1 | progBand |
| previewTimer | 3190 | 2 | 1 | exprChanged |
| busyTimer | 5178 | 2 | 1 | commitWork |
| flashTimer | 5472 | 2 | 1 | flashRecorded |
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
| buildKeypad | 2015 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2061 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2084 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2085 | 12 | — | 0080-elements-1.js |
| foldKeys | 2104 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2120 | 35 | — | 0080-elements-1.js |
| setPage | 2155 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2168 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2181 | 9 | — | 0080-elements-1.js |
| progOn | 2201 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2202 | 4 | — | 0080-elements-1.js |
| progType | 2207 | 7 | — | 0080-elements-1.js |
| progInt | 2215 | 5 | — | 0080-elements-1.js |
| progParts | 2220 | 11 | — | 0080-elements-1.js |
| progBand | 2232 | 10 | progEl | 0080-elements-1.js |
| progSave | 2242 | 1 | — | 0080-elements-1.js |
| rpnClean | 2258 | 9 | — | 0080-elements-1.js |
| rpnItem | 2268 | 8 | — | 0080-elements-1.js |
| rpnLine | 2277 | 1 | — | 0080-elements-1.js |
| rpnFill | 2279 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2286 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2293 | 1 | — | 0080-elements-1.js |
| rpnSave | 2295 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2296 | 1 | — | 0080-elements-1.js |
| rpnKey | 2300 | 7 | — | 0080-elements-1.js |
| rpnArg | 2310 | 14 | — | 0080-elements-1.js |
| rpnWork | 2327 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2337 | 1 | — | 0080-elements-1.js |
| rpnTake | 2338 | 15 | — | 0080-elements-1.js |
| rpnOp | 2353 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2378 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2389 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2400 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2406 | 7 | — | 0080-elements-1.js |
| rpnShown | 2417 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2430 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2461 | 6 | — | 0080-elements-1.js |
| progRefresh | 2468 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2473 | 37 | — | 0080-elements-1.js |
| offerUndo | 2519 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2524 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2542 | 8 | — | 0080-elements-1.js |
| tgt | 2554 | 1 | — | 0080-elements-1.js |
| targetChanged | 2555 | 1 | — | 0080-elements-1.js |
| boxSelected | 2557 | 1 | — | 0080-elements-1.js |
| insert | 2558 | 32 | — | 0080-elements-1.js |
| naturalKey | 2595 | 17 | — | 0080-elements-1.js |
| naturalMove | 2614 | 11 | — | 0080-elements-1.js |
| mlOn | 2632 | 1 | — | 0080-elements-1.js |
| mlLoad | 2633 | 10 | — | 0080-elements-1.js |
| mlSetup | 2644 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2673 | 1 | — | 0080-elements-1.js |
| mlFromField | 2676 | 12 | — | 0080-elements-1.js |
| mlChanged | 2689 | 12 | — | 0080-elements-1.js |
| mlTidy | 2704 | 5 | — | 0080-elements-1.js |
| mlWords | 2710 | 5 | — | 0080-elements-1.js |
| mlTeX | 2720 | 15 | — | 0080-elements-1.js |
| mlInsert | 2736 | 11 | — | 0080-elements-1.js |
| mlAction | 2748 | 9 | — | 0080-elements-1.js |
| action | 2757 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2847 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2965 | 14 | — | 0080-elements-1.js |
| autosize | 2979 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3001 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3008 | 15 | — | 0080-elements-1.js |
| revealX | 3023 | 15 | — | 0080-elements-1.js |
| focusExpr | 3038 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3056 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3095 | 1 | — | 0086-key-modes.js |
| kmParen | 3097 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3103 | 5 | — | 0086-key-modes.js |
| kmPlace | 3110 | 4 | — | 0086-key-modes.js |
| kmBuild | 3114 | 15 | — | 0086-key-modes.js |
| kmSet | 3129 | 4 | — | 0086-key-modes.js |
| kmSync | 3134 | 18 | — | 0086-key-modes.js |
| kmLeave | 3153 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3157 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3173 | 7 | — | 0090-elements-2.js |
| normalizeField | 3180 | 7 | — | 0090-elements-2.js |
| noteField | 3197 | 9 | — | 0090-elements-2.js |
| stepField | 3206 | 13 | — | 0090-elements-2.js |
| syncTyping | 3221 | 1 | — | 0090-elements-2.js |
| exprChanged | 3222 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3243 | 1 | — | 0090-elements-2.js |
| updateMathView | 3247 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3277 | 8 | — | 0090-elements-2.js |
| mathMarks | 3288 | 9 | — | 0090-elements-2.js |
| naturalSource | 3300 | 8 | — | 0090-elements-2.js |
| revealAt | 3308 | 10 | — | 0090-elements-2.js |
| revealIn | 3319 | 5 | — | 0090-elements-2.js |
| inputNotes | 3357 | 86 | — | 0090-elements-2.js |
| withNotes | 3444 | 10 | — | 0090-elements-2.js |
| previewFor | 3456 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3483 | 9 | — | 0090-elements-2.js |
| previewRefs | 3495 | 9 | — | 0090-elements-2.js |
| runPreview | 3504 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3540 | 16 | — | 0090-elements-2.js |
| shownText | 3557 | 6 | — | 0090-elements-2.js |
| displayResult | 3563 | 6 | — | 0090-elements-2.js |
| copyResultText | 3571 | 5 | — | 0090-elements-2.js |
| latexOf | 3579 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3613 | 20 | — | 0090-elements-2.js |
| ungroupText | 3635 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3641 | 4 | — | 0090-elements-2.js |
| resultText | 3645 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3656 | 40 | — | 0090-elements-2.js |
| supText | 3709 | 1 | — | 0090-elements-2.js |
| topApprox | 3711 | 13 | — | 0090-elements-2.js |
| resultLines | 3725 | 7 | — | 0090-elements-2.js |
| hasUnits | 3733 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3739 | 7 | — | 0090-elements-2.js |
| numberNodes | 3749 | 41 | — | 0090-elements-2.js |
| plainInto | 3791 | 14 | — | 0090-elements-2.js |
| groupText | 3811 | 14 | — | 0090-elements-2.js |
| mathWords | 3829 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3893 | 8 | — | 0090-elements-2.js |
| mjLoad | 3907 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3927 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3964 | 7 | — | 0090-elements-2.js |
| showResult | 3971 | 20 | — | 0090-elements-2.js |
| showReply | 3991 | 1 | — | 0090-elements-2.js |
| fitLines | 3994 | 27 | — | 0090-elements-2.js |
| mathResult | 4027 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4168 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4169 | 6 | — | 0090-elements-2.js |
| endsOpen | 4176 | 1 | — | 0090-elements-2.js |
| localMessage | 4177 | 13 | — | 0090-elements-2.js |
| sayable | 4198 | 1 | — | 0090-elements-2.js |
| POLE | 4199 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4200 | 1 | — | 0090-elements-2.js |
| typedCall | 4202 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4213 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4226 | 1 | — | 0100-giac-1.js |
| casKind | 4227 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4246 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4258 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4268 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4278 | 10 | — | 0100-giac-1.js |
| casHint | 4289 | 13 | — | 0100-giac-1.js |
| casLoad | 4305 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4309 | 9 | — | 0100-giac-1.js |
| casFailText | 4320 | 1 | — | 0100-giac-1.js |
| casPlain | 4327 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4328 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4333 | 6 | — | 0100-giac-1.js |
| casSame | 4341 | 5 | — | 0100-giac-1.js |
| casNum | 4362 | 6 | — | 0100-giac-1.js |
| casClose | 4370 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4375 | 1 | — | 0100-giac-1.js |
| listOf | 4376 | 1 | — | 0100-giac-1.js |
| casCheck | 4377 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4485 | 5 | — | 0100-giac-1.js |
| casDefinite | 4495 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4547 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4579 | 23 | — | 0100-giac-1.js |
| topSplit | 4603 | 9 | — | 0100-giac-1.js |
| casAngled | 4618 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4624 | 12 | — | 0100-giac-1.js |
| casTry | 4636 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4771 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4790 | 65 | — | 0100-giac-1.js |
| topArgs | 4856 | 10 | — | 0100-giac-1.js |
| engineForm | 4870 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4871 | 75 | — | 0100-giac-1.js |
| exactAgain | 4957 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4968 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5005 | 15 | — | 0100-giac-1.js |
| quantityName | 5020 | 1 | — | 0100-giac-1.js |
| dimText | 5022 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5034 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5039 | 25 | — | 0100-giac-1.js |
| showPreview | 5072 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5084 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5085 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5086 | 36 | — | 0100-giac-1.js |
| inchHint | 5125 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5136 | 1 | — | 0100-giac-1.js |
| symbolNote | 5139 | 20 | — | 0100-giac-1.js |
| inchNote | 5159 | 11 | — | 0100-giac-1.js |
| cutMessage | 5171 | 6 | — | 0100-giac-1.js |
| commit | 5189 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5201 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5466 | 1 | — | 0100-giac-1.js |
| keptStale | 5467 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5469 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5473 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5480 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5524 | 19 | — | 0100-giac-1.js |
| releaseKept | 5545 | 31 | kept | 0100-giac-1.js |
| keptCut | 5581 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5629 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5652 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5662 | 16 | — | 0100-giac-1.js |
| definitionMade | 5678 | 27 | — | 0100-giac-1.js |
| setInput | 5705 | 8 | — | 0100-giac-1.js |
| hasAns | 5719 | 1 | — | 0110-giac-2.js |
| ansResolved | 5720 | 13 | — | 0110-giac-2.js |
| ansAgain | 5738 | 22 | ansLater | 0110-giac-2.js |
| announce | 5783 | 7 | — | 0110-giac-2.js |
| formBoxes | 5816 | 1 | — | 0110-giac-2.js |
| cfRow | 5818 | 1 | — | 0110-giac-2.js |
| cfCol | 5819 | 1 | — | 0110-giac-2.js |
| cfOp | 5820 | 1 | — | 0110-giac-2.js |
| cfBig | 5821 | 1 | — | 0110-giac-2.js |
| cfT | 5822 | 1 | — | 0110-giac-2.js |
| cfLbl | 5823 | 1 | — | 0110-giac-2.js |
| textWidth | 5923 | 1 | — | 0110-giac-2.js |
| cfTeX | 5925 | 1 | — | 0110-giac-2.js |
| renderTeX | 5926 | 4 | — | 0110-giac-2.js |
| scanBox | 5934 | 11 | — | 0110-giac-2.js |
| boxText | 5946 | 5 | — | 0110-giac-2.js |
| isName | 5951 | 1 | — | 0110-giac-2.js |
| asUnknown | 5954 | 5 | — | 0110-giac-2.js |
| formUnknown | 5962 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5964 | 9 | — | 0110-giac-2.js |
| formVar | 5974 | 5 | — | 0110-giac-2.js |
| formValue | 5979 | 10 | — | 0110-giac-2.js |
| eqNames | 5990 | 4 | — | 0110-giac-2.js |
| countEq | 5994 | 1 | — | 0110-giac-2.js |
| formProblems | 5996 | 36 | — | 0110-giac-2.js |
| formMissing | 6033 | 9 | — | 0110-giac-2.js |
| openForm | 6043 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6166 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6228 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6252 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6302 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6306 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6341 | 7 | — | 0110-giac-2.js |
| showCellPos | 6348 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6353 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6381 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6391 | 1 | — | 0110-giac-2.js |
| buildEquations | 6392 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6426 | 2 | — | 0110-giac-2.js |
| removeEquation | 6428 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6439 | 6 | — | 0110-giac-2.js |
| eqSide | 6446 | 5 | — | 0110-giac-2.js |
| solveExpr | 6451 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6465 | 4 | — | 0110-giac-2.js |
| closeForm | 6469 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6481 | 4 | — | 0110-giac-2.js |
| focusBox | 6488 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6497 | 11 | — | 0110-giac-2.js |
| formEnter | 6511 | 17 | — | 0110-giac-2.js |
| formChanged | 6528 | 67 | — | 0110-giac-2.js |
| revealResult | 6599 | 14 | — | 0110-giac-2.js |
| formInsert | 6614 | 17 | — | 0110-giac-2.js |
| formCalculate | 6631 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6664 | 8 | — | 0110-giac-2.js |
| formRestore | 6672 | 8 | — | 0110-giac-2.js |
| formRemember | 6681 | 19 | — | 0110-giac-2.js |
| keepDraft | 6703 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6708 | 5 | — | 0110-giac-2.js |
| formStep | 6714 | 14 | — | 0110-giac-2.js |
| formClear | 6728 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6739 | 23 | — | 0110-giac-2.js |
| matrixCells | 6763 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6773 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6786 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6803 | 11 | — | 0110-giac-2.js |
| pasteValue | 6816 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6824 | 10 | — | 0110-giac-2.js |
| pastedValues | 6835 | 12 | — | 0110-giac-2.js |
| pasteText | 6849 | 6 | — | 0110-giac-2.js |
| clipApi | 6858 | 1 | — | 0110-giac-2.js |
| clipShow | 6861 | 4 | — | 0110-giac-2.js |
| clipLook | 6865 | 8 | — | 0110-giac-2.js |
| clipPaste | 6873 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6886 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6953 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6962 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6991 | 27 | — | 0110-giac-2.js |
| parseBlock | 7018 | 17 | — | 0110-giac-2.js |
| formPaste | 7035 | 42 | — | 0110-giac-2.js |
| splitTop | 7079 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7090 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7133 | 8 | — | 0110-giac-2.js |
| hasX | 7147 | 1 | — | 0110-giac-2.js |
| hasVar | 7148 | 1 | — | 0110-giac-2.js |
| r6 | 7149 | 1 | — | 0110-giac-2.js |
| eqVars | 7150 | 4 | — | 0110-giac-2.js |
| formGraphable | 7154 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7174 | 11 | — | 0110-giac-2.js |
| around | 7185 | 1 | — | 0110-giac-2.js |
| pairText | 7186 | 1 | — | 0110-giac-2.js |
| formGraph | 7187 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7271 | 11 | — | 0120-giac-3.js |
| plotSystem | 7283 | 15 | — | 0120-giac-3.js |
| matrixRows | 7309 | 15 | — | 0120-giac-3.js |
| graphRoute | 7324 | 32 | — | 0120-giac-3.js |
| graphOf | 7356 | 23 | — | 0120-giac-3.js |
| graphLabel | 7380 | 2 | — | 0120-giac-3.js |
| plottable | 7387 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7396 | 1 | — | 0120-giac-3.js |
| beforeClose | 7398 | 4 | — | 0120-giac-3.js |
| selectBox | 7404 | 17 | — | 0120-giac-3.js |
| firstPart | 7423 | 5 | — | 0120-giac-3.js |
| referenceParts | 7441 | 1 | — | 0120-giac-3.js |
| referenceText | 7442 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7443 | 1 | — | 0120-giac-3.js |
| lineRefs | 7445 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7446 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7468 | 16 | — | 0120-giac-3.js |
| rowValue | 7514 | 7 | — | 0120-giac-3.js |
| insertText | 7524 | 7 | — | 0120-giac-3.js |
| wrapValue | 7531 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7545 | 7 | — | 0120-giac-3.js |
| roundHowText | 7553 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7559 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7584 | 4 | — | 0120-giac-3.js |
| halfUlp | 7589 | 5 | — | 0120-giac-3.js |
| keptValue | 7601 | 7 | — | 0120-giac-3.js |
| applyUnc | 7610 | 10 | — | 0120-giac-3.js |
| settlePM | 7624 | 1 | — | 0120-giac-3.js |
| settleUnc | 7629 | 21 | — | 0120-giac-3.js |
| pmRight | 7668 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7669 | 1 | — | 0120-giac-3.js |
| lossKind | 7670 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7685 | 1 | — | 0120-giac-3.js |
| lossFound | 7688 | 17 | — | 0120-giac-3.js |
| settleLoss | 7707 | 31 | — | 0120-giac-3.js |
| lossPreview | 7740 | 6 | — | 0120-giac-3.js |
| decParts | 7748 | 6 | — | 0120-giac-3.js |
| sigDigits | 7755 | 1 | — | 0120-giac-3.js |
| roundSig | 7757 | 12 | — | 0120-giac-3.js |
| decAgree | 7770 | 7 | — | 0120-giac-3.js |
| curPrecision | 7778 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7782 | 1 | — | 0120-giac-3.js |
| ansBack | 7798 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7816 | 1 | — | 0120-giac-3.js |
| bigGet | 7822 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7825 | 1 | — | 0120-giac-3.js |
| bigTried | 7826 | 1 | — | 0120-giac-3.js |
| hpGet | 7827 | 1 | — | 0120-giac-3.js |
| selUnc | 7831 | 5 | — | 0120-giac-3.js |
| lineUsable | 7837 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7839 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7843 | 5 | — | 0120-giac-3.js |
| refApprox | 7849 | 12 | — | 0120-giac-3.js |
| refineRefs | 7865 | 31 | — | 0120-giac-3.js |
| askExact | 7900 | 5 | — | 0120-giac-3.js |
| knowSure | 7907 | 17 | — | 0120-giac-3.js |
| sureRefs | 7925 | 1 | — | 0120-giac-3.js |
| lineAgain | 7931 | 1 | — | 0120-giac-3.js |
| bigExact | 7932 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7974 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7986 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7992 | 4 | — | 0120-giac-3.js |
| insertResult | 7997 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8035 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8044 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8046 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8052 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8053 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8061 | 1 | — | 0120-giac-3.js |
| renderHistory | 8069 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8108 | 4 | — | 0120-giac-3.js |
| drawOlder | 8112 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8127 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8131 | 12 | — | 0120-giac-3.js |
| historyItem | 8144 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8207 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8233 | 16 | — | 0120-giac-3.js |
| oneItems | 8255 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8256 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8257 | 11 | — | 0120-giac-3.js |
| oneLines | 8268 | 14 | — | 0120-giac-3.js |
| edgeFade | 8284 | 6 | — | 0120-giac-3.js |
| fadeSel | 8294 | 1 | — | 0120-giac-3.js |
| fadesIn | 8295 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8308 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8317 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8343 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8394 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8395 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8403 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8437 | 92 | — | 0120-giac-3.js |
| functionOfX | 8532 | 8 | — | 0120-giac-3.js |
| outerParens | 8541 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8560 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8619 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8629 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8639 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8652 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8656 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8668 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8680 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8683 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8703 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8709 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8710 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8717 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8746 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8747 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8751 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8771 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8884 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8931 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9120 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9185 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9217 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9237 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10349 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10361 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10384 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10391 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10408 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10413 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10425 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10436 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10498 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10537 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10657 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10699 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10706 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10707 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10720 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10721 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10722 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10728 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10754 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10762 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10828 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10870 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10879 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10888 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10897 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10907 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10921 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10937 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10942 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10954 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10955 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10956 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10958 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10961 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10968 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10980 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10981 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10983 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10992 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10995 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11006 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11007 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11024 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11040 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11055 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11069 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11070 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11072 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11119 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11137 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11145 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11166 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11167 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11178 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11191 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11225 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11239 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11393 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11402 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11420 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11429 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11450 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11456 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11477 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11483 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11493 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11508 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11540 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11545 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11584 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11613 | 17 | — | 0150-a-line-of-the.js |
| panel | 11632 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11677 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11744 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11752 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11773 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11778 | 14 | — | 0160-examples.js |
| runStarter | 11792 | 6 | nextOpts | 0160-examples.js |
| useExample | 11942 | 5 | — | 0160-examples.js |
| openExamples | 11947 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11981 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 12017 | 7 | — | 0170-catalogs.js |
| catName | 12061 | 1 | — | 0170-catalogs.js |
| openCatalog | 12180 | 73 | — | 0170-catalogs.js |
| localName | 12258 | 6 | — | 0170-catalogs.js |
| catalogRow | 12264 | 33 | — | 0170-catalogs.js |
| functionTemplate | 12299 | 11 | — | 0170-catalogs.js |
| useItem | 12310 | 5 | — | 0170-catalogs.js |
| unitText | 12352 | 5 | — | 0170-catalogs.js |
| loadSugData | 12357 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12364 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12392 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12408 | 15 | — | 0170-catalogs.js |
| unitsIn | 12425 | 14 | — | 0170-catalogs.js |
| unitNote | 12439 | 1 | — | 0170-catalogs.js |
| conversionChips | 12441 | 13 | — | 0170-catalogs.js |
| nameChips | 12456 | 40 | — | 0170-catalogs.js |
| unitCategory | 12497 | 4 | — | 0170-catalogs.js |
| showSuggest | 12501 | 11 | — | 0170-catalogs.js |
| applySuggest | 12513 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12534 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12576 | 62 | — | 0170-catalogs.js |
| argContext | 12644 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12662 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12698 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12726 | 1 | — | 0180-plot.js |
| topParts | 12728 | 12 | — | 0180-plot.js |
| topEquals | 12741 | 9 | — | 0180-plot.js |
| lineItems | 12753 | 28 | — | 0180-plot.js |
| equal2dKey | 12785 | 1 | — | 0180-plot.js |
| equal2dFor | 12786 | 9 | — | 0180-plot.js |
| plotItems | 12795 | 7 | — | 0180-plot.js |
| itemDefines | 12805 | 1 | — | 0180-plot.js |
| boxKind | 12819 | 1 | — | 0180-plot.js |
| tRange | 12821 | 1 | — | 0180-plot.js |
| sampleCurve | 12823 | 27 | — | 0180-plot.js |
| marchCells | 12852 | 48 | — | 0180-plot.js |
| gridAxis | 12900 | 1 | — | 0180-plot.js |
| computeImplicit | 12902 | 50 | — | 0180-plot.js |
| implicitWindow | 12953 | 8 | — | 0180-plot.js |
| shownExpr | 12964 | 1 | — | 0180-plot.js |
| setItems | 12965 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13006 | 1 | — | 0190-sliders.js |
| sliderLetters | 13008 | 13 | — | 0190-sliders.js |
| withSliders | 13022 | 4 | — | 0190-sliders.js |
| sliderOf | 13029 | 9 | — | 0190-sliders.js |
| sliderSet | 13038 | 5 | — | 0190-sliders.js |
| sliderValues | 13043 | 5 | — | 0190-sliders.js |
| sliderShown | 13048 | 1 | — | 0190-sliders.js |
| sliderBox | 13051 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13177 | 22 | — | 0190-sliders.js |
| sliderGif | 13201 | 39 | — | 0190-sliders.js |
| frameWithBand | 13241 | 12 | — | 0190-sliders.js |
| closedCurve | 13255 | 6 | — | 0190-sliders.js |
| selfCrossings | 13267 | 35 | — | 0190-sliders.js |
| crossesItself | 13302 | 38 | — | 0190-sliders.js |
| overlapShare | 13343 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13379 | 1 | — | 0190-sliders.js |
| curveValue | 13380 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13396 | 23 | — | 0190-sliders.js |
| computeCurves | 13419 | 12 | — | 0190-sliders.js |
| curvesBox | 13432 | 8 | — | 0190-sliders.js |
| drawCurves | 13440 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13460 | 10 | — | 0190-sliders.js |
| openPlot | 13470 | 200 | — | 0190-sliders.js |
| openPlotWith | 13678 | 30 | — | 0190-sliders.js |
| askEngine | 13714 | 4 | — | 0190-sliders.js |
| numValue | 13722 | 4 | — | 0190-sliders.js |
| exactText | 13727 | 4 | — | 0190-sliders.js |
| applyPending | 13732 | 45 | — | 0190-sliders.js |
| compute | 13777 | 92 | — | 0190-sliders.js |
| autoView | 13869 | 50 | — | 0190-sliders.js |
| ctlRoom | 13920 | 4 | — | 0190-sliders.js |
| withoutRoom | 13925 | 5 | — | 0190-sliders.js |
| gifRoom | 13931 | 5 | — | 0190-sliders.js |
| niceStep | 13936 | 6 | — | 0190-sliders.js |
| engineNum | 13943 | 3 | — | 0190-sliders.js |
| fmt | 13947 | 7 | — | 0190-sliders.js |
| gridValues | 13956 | 8 | — | 0190-sliders.js |
| viewOk | 13965 | 4 | — | 0190-sliders.js |
| draw | 13969 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14080 | 27 | — | 0190-sliders.js |
| shortValue | 14109 | 10 | — | 0190-sliders.js |
| zoom | 14119 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14150 | 134 | — | 0190-sliders.js |
| showPoint | 14284 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14310 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14359 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14360 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14365 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14381 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14385 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14386 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14401 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14430 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14440 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14461 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14520 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14529 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14540 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14551 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14562 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14587 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14602 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14623 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14637 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14656 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14676 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14689 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14718 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14723 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14736 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14744 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14746 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14765 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14788 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14794 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14802 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14821 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14852 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14864 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14877 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14879 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14884 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14890 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14891 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14893 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14894 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14901 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14919 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14946 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15014 | 56 | — | 0230-area.js |
| syncAreaBox | 15071 | 8 | — | 0230-area.js |
| setAreaOpen | 15081 | 11 | — | 0230-area.js |
| revToggled | 15094 | 11 | — | 0230-area.js |
| revFailed | 15113 | 6 | — | 0230-area.js |
| revLit | 15119 | 1 | — | 0230-area.js |
| revTo3d | 15120 | 25 | — | 0230-area.js |
| revHint | 15147 | 13 | — | 0230-area.js |
| revReady | 15162 | 7 | — | 0230-area.js |
| buildShapes | 15173 | 27 | — | 0230-area.js |
| buildShapes2d | 15200 | 1 | — | 0230-area.js |
| drawShape2d | 15203 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15214 | 19 | — | 0230-area.js |
| areaG | 15233 | 1 | — | 0230-area.js |
| areaTyped | 15237 | 1 | — | 0230-area.js |
| areaPairChanged | 15238 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15305 | 16 | — | 0230-area.js |
| findCrossings | 15325 | 34 | — | 0230-area.js |
| crossingsOver | 15362 | 12 | — | 0230-area.js |
| niceNumber | 15376 | 14 | — | 0230-area.js |
| short | 15390 | 1 | — | 0230-area.js |
| splitRoots | 15392 | 8 | — | 0230-area.js |
| computeArea | 15403 | 10 | — | 0230-area.js |
| areaKey | 15414 | 4 | — | 0230-area.js |
| showAreaMode | 15418 | 7 | — | 0230-area.js |
| setAreaMode | 15425 | 11 | — | 0230-area.js |
| revealArea | 15437 | 9 | — | 0230-area.js |
| computeAreaOnly | 15447 | 75 | — | 0230-area.js |
| seriesY | 15524 | 11 | — | 0230-area.js |
| drawArea | 15535 | 88 | — | 0230-area.js |
| fmtK | 15624 | 5 | — | 0230-area.js |
| revState | 15630 | 4 | — | 0230-area.js |
| revUndoable | 15634 | 12 | — | 0230-area.js |
| revRestore | 15646 | 7 | — | 0230-area.js |
| revOpen | 15654 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15673 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15674 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15676 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15681 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15693 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15696 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15710 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15744 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15751 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15759 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15779 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15789 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15793 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15848 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15850 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15988 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16015 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16096 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16240 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16272 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16285 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16301 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16302 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16304 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16316 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16329 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16336 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16340 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16351 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16557 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16574 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16740 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16758 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16761 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16785 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16805 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16812 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16837 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16850 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16916 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17030 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17065 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17078 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17108 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17130 | 1 | — | 0260-volume.js |
| shapeTo3d | 17132 | 7 | — | 0260-volume.js |
| buildVolume3d | 17139 | 143 | — | 0260-volume.js |
| volumeAuto | 17284 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17296 | 6 | — | 0260-volume.js |
| drawSphere | 17304 | 25 | — | 0260-volume.js |
| clearVolume | 17330 | 8 | — | 0260-volume.js |
| setVolumeShade | 17340 | 15 | — | 0260-volume.js |
| solidNow | 17363 | 7 | — | 0260-volume.js |
| showSolidValues | 17370 | 17 | — | 0260-volume.js |
| solidRefresh | 17388 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17393 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17400 | 30 | — | 0260-volume.js |
| volumeSetup | 17431 | 10 | — | 0260-volume.js |
| realRegion | 17451 | 10 | — | 0260-volume.js |
| findRealRegion | 17461 | 58 | — | 0260-volume.js |
| signChanges | 17520 | 9 | — | 0260-volume.js |
| polar | 17529 | 1 | — | 0260-volume.js |
| regionExpr | 17532 | 6 | — | 0260-volume.js |
| regionNumeric | 17540 | 10 | — | 0260-volume.js |
| regionDigits | 17551 | 1 | — | 0260-volume.js |
| regionExact | 17557 | 1 | — | 0260-volume.js |
| regionIntegral | 17560 | 9 | — | 0260-volume.js |
| aboutValue | 17570 | 1 | — | 0260-volume.js |
| computeVolume | 17573 | 32 | — | 0260-volume.js |
| encOffer | 17608 | 9 | — | 0260-volume.js |
| computeSurface | 17619 | 64 | — | 0260-volume.js |
| encD | 17706 | 1 | — | 0260-volume.js |
| encGrid | 17708 | 5 | — | 0260-volume.js |
| encParts | 17714 | 22 | — | 0260-volume.js |
| encEdge | 17738 | 14 | — | 0260-volume.js |
| nearSimples | 17753 | 12 | — | 0260-volume.js |
| nearSimple | 17765 | 1 | — | 0260-volume.js |
| shiftSq | 17767 | 1 | — | 0260-volume.js |
| encValues | 17769 | 1 | — | 0260-volume.js |
| encRound | 17771 | 39 | — | 0260-volume.js |
| encRect | 17812 | 33 | — | 0260-volume.js |
| encSum | 17847 | 28 | — | 0260-volume.js |
| encNumeric | 17877 | 6 | — | 0260-volume.js |
| encText | 17884 | 12 | — | 0260-volume.js |
| encExpr | 17898 | 13 | — | 0260-volume.js |
| encIntegral | 17913 | 20 | — | 0260-volume.js |
| encRegion | 17936 | 34 | — | 0260-volume.js |
| computeEnclosed | 17971 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18061 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18062 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18075 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18087 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18110 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18209 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18281 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18298 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18298 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18300 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18307 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18322 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18330 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18336 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18370 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18380 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18392 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18476 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18482 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18491 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18564 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18566 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18575 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18600 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18631 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18697 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18717 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18730 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18741 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18742 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18748 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18798 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18799 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18805 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18829 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18838 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18869 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18876 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18879 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18886 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18904 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18908 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18931 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18938 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18943 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18944 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19127 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19140 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19190 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19198 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19214 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19248 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19266 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19267 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19274 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19280 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19292 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19297 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19312 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19331 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19352 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19402 | 10 | — | 0290-3d-plot-1.js |
| labText | 19413 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19416 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19417 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19428 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19443 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19448 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19467 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19482 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19511 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19513 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19515 | 1 | — | 0290-3d-plot-1.js |
| digits | 19517 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19527 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19531 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19538 | 29 | — | 0290-3d-plot-1.js |
| digText | 19568 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19577 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19579 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19581 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19585 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19597 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19677 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19686 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19702 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19709 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19878 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19905 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19934 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19955 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19967 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19980 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19993 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20053 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20056 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20085 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20163 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20194 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20236 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20282 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20289 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20295 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20304 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20309 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20315 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20316 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20317 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20321 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20322 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20323 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20331 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20383 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20407 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20464 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20494 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20525 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20549 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20556 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20611 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20618 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20829 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20848 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20891 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20894 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20895 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20897 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20901 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20907 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21022 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21071 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21091 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21226 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21239 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21296 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21417 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21582 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21625 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21825 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21846 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21848 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21859 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21878 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21909 | 1 | — | 0310-3d-plot-3.js |
| pp | 21911 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21914 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21921 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21931 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21938 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21976 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22016 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22024 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22031 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22061 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22063 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22070 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22087 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22101 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22176 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22291 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22361 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22390 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22443 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22468 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22527 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22539 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22791 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22795 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23578 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23591 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23612 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23643 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23866 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23882 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23888 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23900 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23946 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23960 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23980 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24003 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24027 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24048 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24063 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24083 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24108 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24118 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24141 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24154 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24180 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24709 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24715 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24717 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24736 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24794 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24798 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24804 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24812 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24824 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25032 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25033 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25034 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25060 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25067 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25079 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25088 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25108 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25131 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25137 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25141 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25160 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25198 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25242 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25278 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25279 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25285 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25287 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25299 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25312 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25324 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25335 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25354 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25367 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25389 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25396 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25408 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25413 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25458 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25486 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25501 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25538 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25606 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25819 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25844 | 14 | — | 0380-user-definitions.js |
| noteNames | 25859 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25875 | 26 | — | 0380-user-definitions.js |
| renameDef | 25905 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25914 | 1 | — | 0380-user-definitions.js |
| openDefs | 25915 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26062 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26070 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26089 | 9 | — | 0390-exchange-rates.js |
| openRates | 26098 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26132 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26142 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26143 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26152 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26163 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26173 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26217 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26238 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26250 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26263 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26276 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26277 | 28 | — | 0400-history-search-selection.js |
| selKey | 26310 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26311 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26335 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26360 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26368 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26396 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26404 | 12 | — | 0400-history-search-selection.js |
| selMore | 26416 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26489 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26494 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26506 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26507 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26523 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26532 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26557 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26582 | 12 | — | 0410-memory-keys.js |
| showMemory | 26594 | 6 | — | 0410-memory-keys.js |
| memOp | 26606 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26623 | 3 | — | 0410-memory-keys.js |
| memAdd | 26626 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26676 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26693 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26703 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26709 | 5 | — | 0420-what-is-new.js |
| closeNews | 26716 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26717 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26762 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26786 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26789 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26802 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26831 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26841 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26846 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26855 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26905 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26907 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26923 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26932 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26941 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26959 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26981 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26999 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27008 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27025 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27034 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27043 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27053 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27064 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27088 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27110 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27124 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27130 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27136 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27151 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27255 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27262 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27290 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27296 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27305 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27312 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27321 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27326 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27331 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27332 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27333 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27342 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27347 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27358 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27365 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27389 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27392 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27409 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27440 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27447 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27450 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27453 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27457 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27468 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27487 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27705 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27723 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27725 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27733 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27736 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27745 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27752 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27759 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27787 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27788 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27792 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27804 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27818 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27880 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27913 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28002 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28015 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28048 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28111 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28113 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28149 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28182 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28195 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28209 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28270 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28280 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28290 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28393 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28468 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28518 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28591 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28631 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28636 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28642 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28700 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28707 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28709 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28729 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28730 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28733 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28737 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28783 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28802 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28808 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28814 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28860 | 1 | — | 0450-conversion.js |
| fuelFrom | 28861 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28864 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28883 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28885 | 5 | — | 0460-statistics-1.js |
| statNum | 28891 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28906 | 5 | — | 0460-statistics-1.js |
| statVal | 28915 | 4 | — | 0460-statistics-1.js |
| statPlain | 28927 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28938 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28950 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28962 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28975 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28982 | 4 | — | 0460-statistics-1.js |
| statMedian | 28992 | 1 | — | 0460-statistics-1.js |
| statSum | 28996 | 5 | — | 0460-statistics-1.js |
| statOne | 29002 | 17 | — | 0460-statistics-1.js |
| allSame | 29022 | 1 | — | 0460-statistics-1.js |
| statLine | 29025 | 17 | — | 0460-statistics-1.js |
| statR2 | 29044 | 10 | — | 0460-statistics-1.js |
| statModels | 29055 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29174 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29184 | 14 | — | 0460-statistics-1.js |
| slipKey | 29226 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29228 | 155 | — | 0460-statistics-1.js |
| importDecode | 29398 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29415 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29436 | 7 | — | 0460-statistics-1.js |
| importParse | 29444 | 33 | — | 0460-statistics-1.js |
| importFailText | 29477 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29488 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29503 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29578 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29602 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29608 | 2 | — | 0460-statistics-1.js |
| noteWord | 29612 | 1 | — | 0460-statistics-1.js |
| noteUses | 29614 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29628 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30304 | 9 | — | 0460-statistics-1.js |
| DISTS | 30314 | 7 | — | 0460-statistics-1.js |
| distCheck | 30323 | 7 | — | 0460-statistics-1.js |
| distPdf | 30331 | 14 | — | 0460-statistics-1.js |
| distMoments | 30366 | 7 | — | 0470-statistics-2.js |
| distRange | 30373 | 8 | — | 0470-statistics-2.js |
| distExpr | 30387 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30404 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30447 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30475 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30491 | 8 | — | 0470-statistics-2.js |
| tickNum | 30499 | 1 | — | 0470-statistics-2.js |
| binStep | 30503 | 10 | — | 0470-statistics-2.js |
| statPoly | 30514 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30535 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30537 | 1 | — | 0470-statistics-2.js |
| statsNow | 30543 | 1 | — | 0470-statistics-2.js |
| statsWith | 30550 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30562 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30585 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30599 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31337 | 5 | — | 0470-statistics-2.js |
| convertPane | 31344 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31351 | 196 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31753 | 1 | — | 0480-tools-1.js |
| toolMatches | 31754 | 6 | — | 0480-tools-1.js |
| toolTexts | 31765 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31778 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31787 | 4 | — | 0480-tools-1.js |
| toolMoment | 31796 | 1 | — | 0480-tools-1.js |
| toolCopy | 31797 | 1 | — | 0480-tools-1.js |
| toolKeep | 31798 | 1 | — | 0480-tools-1.js |
| toolMemo | 31800 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31801 | 1 | — | 0480-tools-1.js |
| itApi | 31802 | 8 | — | 0480-tools-1.js |
| loadCAD | 31811 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31817 | 4 | — | 0480-tools-1.js |
| cadApi | 31821 | 12 | — | 0480-tools-1.js |
| openCAD | 31833 | 4 | — | 0480-tools-1.js |
| pickCad | 31839 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31864 | 8 | — | 0480-tools-1.js |
| cadArrived | 31872 | 26 | — | 0480-tools-1.js |
| loadAR | 31899 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31902 | 4 | — | 0480-tools-1.js |
| arApi | 31908 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31915 | 3 | — | 0480-tools-1.js |
| loadTech | 31921 | 4 | — | 0480-tools-1.js |
| jsonOf | 31925 | 1 | — | 0480-tools-1.js |
| techApi | 31926 | 23 | — | 0480-tools-1.js |
| openTech | 31949 | 3 | — | 0480-tools-1.js |
| addToolLine | 31954 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31968 | 1 | — | 0480-tools-1.js |
| itKindOf | 31973 | 15 | — | 0480-tools-1.js |
| itWork | 31988 | 4 | — | 0480-tools-1.js |
| itPreview | 31993 | 8 | — | 0480-tools-1.js |
| itCommit | 32002 | 8 | — | 0480-tools-1.js |
| updateItBand | 32013 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32029 | 3 | — | 0480-tools-1.js |
| useTool | 32032 | 11 | — | 0480-tools-1.js |
| toolRow | 32043 | 5 | — | 0480-tools-1.js |
| openTools | 32048 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32114 | 2 | — | 0480-tools-1.js |
| PV | 32117 | 23 | — | 0480-tools-1.js |
| PHYS | 32142 | 144 | — | 0480-tools-1.js |
| sigDigits | 32287 | 8 | — | 0480-tools-1.js |
| sigRound | 32297 | 13 | — | 0480-tools-1.js |
| unitShow | 32311 | 1 | — | 0480-tools-1.js |
| supNum | 32312 | 1 | — | 0480-tools-1.js |
| unitDim | 32315 | 8 | — | 0480-tools-1.js |
| physValue | 32325 | 11 | — | 0480-tools-1.js |
| physParse | 32337 | 6 | — | 0480-tools-1.js |
| physSolve | 32344 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32384 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32585 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32586 | 1 | — | 0480-tools-1.js |
| prRng | 32589 | 5 | — | 0480-tools-1.js |
| prGcd | 32594 | 1 | — | 0480-tools-1.js |
| prQ | 32595 | 1 | — | 0480-tools-1.js |
| prQtext | 32596 | 1 | — | 0480-tools-1.js |
| prPoly | 32599 | 9 | — | 0480-tools-1.js |
| prMake | 32609 | 75 | — | 0480-tools-1.js |
| prSteps | 32685 | 1 | — | 0480-tools-1.js |
| prAsk | 32686 | 6 | — | 0480-tools-1.js |
| prAnswer | 32693 | 8 | — | 0480-tools-1.js |
| prParts | 32702 | 7 | — | 0480-tools-1.js |
| prJudge | 32710 | 23 | — | 0480-tools-1.js |
| prHint | 32734 | 11 | — | 0480-tools-1.js |
| prRedo | 32745 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32746 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32747 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32751 | 2 | — | 0480-tools-1.js |
| prIsIT | 32753 | 1 | — | 0480-tools-1.js |
| prSub | 32754 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32755 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32756 | 76 | — | 0480-tools-1.js |
| prAskIT | 32832 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32858 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32870 | 18 | — | 0480-tools-1.js |
| prHintIT | 32889 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32917 | 32 | — | 0480-tools-1.js |
| itGoName | 33065 | 6 | — | 0490-tools-2.js |
| itGo | 33071 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33076 | 23 | — | 0490-tools-2.js |
| openITIndex | 33099 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33113 | 13 | — | 0490-tools-2.js |
| prPrint | 33126 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33136 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33246 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33330 | 1 | — | 0490-tools-2.js |
| cardOf | 33339 | 1 | — | 0490-tools-2.js |
| levelName | 33340 | 1 | — | 0490-tools-2.js |
| openLearn | 33341 | 30 | — | 0490-tools-2.js |
| cardGraph | 33372 | 34 | — | 0490-tools-2.js |
| cardExample | 33410 | 18 | — | 0490-tools-2.js |
| cardSection | 33428 | 1 | — | 0490-tools-2.js |
| symLearned | 33445 | 1 | — | 0490-tools-2.js |
| symDictInto | 33446 | 26 | — | 0490-tools-2.js |
| symExample | 33476 | 7 | — | 0490-tools-2.js |
| symSlider | 33484 | 25 | — | 0490-tools-2.js |
| openSymCard | 33510 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33537 | 33 | — | 0490-tools-2.js |
| openCard | 33571 | 34 | — | 0490-tools-2.js |
| autoArgs | 33606 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33616 | 27 | — | 0490-tools-2.js |
| keyWhere | 33647 | 8 | — | 0490-tools-2.js |
| howShown | 33655 | 1 | — | 0490-tools-2.js |
| howGo | 33656 | 1 | — | 0490-tools-2.js |
| howRow | 33657 | 9 | — | 0490-tools-2.js |
| cardForLine | 33667 | 24 | — | 0490-tools-2.js |
| cardKeys | 33692 | 1 | — | 0490-tools-2.js |
| cardHow | 33697 | 7 | — | 0490-tools-2.js |
| lsE | 33705 | 1 | — | 0490-tools-2.js |
| lsS | 33706 | 1 | — | 0490-tools-2.js |
| lessonFill | 33717 | 10 | — | 0490-tools-2.js |
| prHow | 33728 | 1 | — | 0490-tools-2.js |
| unitSheet | 33731 | 10 | — | 0490-tools-2.js |
| newestLine | 33744 | 1 | — | 0490-tools-2.js |
| openToolId | 33745 | 1 | — | 0490-tools-2.js |
| open3dTry | 33746 | 7 | — | 0490-tools-2.js |
| needLine | 33753 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33754 | 36 | — | 0490-tools-2.js |
| openAppCard | 33790 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33809 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33814 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33822 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33834 | 8 | — | 0500-lists.js |
| openLists | 33842 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33852 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33916 | 2 | — | 0510-result-actions.js |
| copyActs | 33918 | 1 | — | 0510-result-actions.js |
| valueSheet | 33919 | 6 | — | 0510-result-actions.js |
| resultSheet | 33928 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33942 | 7 | — | 0510-result-actions.js |
| keepResult | 33954 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34126 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34331 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34371 | 1 | — | 0520-settings.js |
| updateChips | 34372 | 12 | — | 0520-settings.js |
| fitBar | 34390 | 8 | — | 0520-settings.js |
| fitEntry | 34408 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34424 | 10 | — | 0520-settings.js |
| precisionSheet | 34435 | 14 | — | 0520-settings.js |
| cycle | 34449 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34475 | 5 | — | 0530-about.js |
| shareApp | 34481 | 6 | — | 0530-about.js |
| sendFeedback | 34489 | 9 | — | 0530-about.js |
| openAbout | 34498 | 51 | — | 0530-about.js |
| loadLicenses | 34550 | 10 | — | 0530-about.js |
| openLicenses | 34560 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34590 | 1 | — | 0540-pro.js |
| proPrompt | 34596 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34633 | 5 | — | 0540-pro.js |
| openTerms | 34641 | 1 | — | 0540-pro.js |
| cautionLine | 34647 | 4 | — | 0540-pro.js |
| joinSentences | 34652 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34657 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34669 | 1 | — | 0540-pro.js |
| PRO_LINE | 34671 | 24 | — | 0540-pro.js |
| PRO_INFO | 34696 | 32 | — | 0540-pro.js |
| proFeatures | 34732 | 7 | — | 0540-pro.js |
| proIco | 34762 | 6 | — | 0540-pro.js |
| freeFeatures | 34769 | 6 | — | 0540-pro.js |
| openPro | 34775 | 7 | — | 0540-pro.js |
| proStrip | 34786 | 18 | — | 0540-pro.js |
| fillPro | 34804 | 78 | — | 0540-pro.js |
| buyPro | 34882 | 4 | — | 0540-pro.js |
| restorePro | 34886 | 5 | — | 0540-pro.js |
| proChanged | 34892 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34908 | 30 | — | 0550-export.js |
| plainNumber | 34943 | 4 | — | 0550-export.js |
| clearHistImport | 34955 | 4 | histImport | 0550-export.js |
| importHistory | 34959 | 6 | histImport | 0550-export.js |
| csvContext | 34980 | 6 | — | 0550-export.js |
| readContext | 34986 | 13 | — | 0550-export.js |
| mapSnapshot | 34999 | 1 | — | 0550-export.js |
| fitFormOk | 35004 | 1 | — | 0550-export.js |
| histArith | 35010 | 28 | — | 0550-export.js |
| histValueOk | 35038 | 1 | — | 0550-export.js |
| histDec | 35046 | 1 | — | 0550-export.js |
| histKindCell | 35054 | 1 | — | 0550-export.js |
| histValueCell | 35061 | 1 | — | 0550-export.js |
| histSolFits | 35064 | 9 | — | 0550-export.js |
| histValueFits | 35076 | 21 | — | 0550-export.js |
| histToolFromFile | 35101 | 15 | — | 0550-export.js |
| histKeyExpr | 35117 | 1 | — | 0550-export.js |
| histFromComma | 35119 | 7 | — | 0550-export.js |
| histFromFile | 35130 | 6 | — | 0550-export.js |
| histExprFromFile | 35139 | 4 | — | 0550-export.js |
| histMinute | 35145 | 1 | — | 0550-export.js |
| histFileSame | 35158 | 23 | — | 0550-export.js |
| histAnswerKey | 35184 | 6 | — | 0550-export.js |
| histSameLine | 35193 | 2 | — | 0550-export.js |
| renumberRead | 35199 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35214 | 6 | — | 0550-export.js |
| parseHistoryFile | 35221 | 91 | — | 0550-export.js |
| histCsvKey | 35337 | 1 | — | 0550-export.js |
| readHistoryFile | 35346 | 85 | histPinned | 0550-export.js |
| historyFileText | 35435 | 1 | — | 0550-export.js |
| exportHistory | 35438 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35469 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35474 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35482 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35492 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35498 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35507 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35525 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35555 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35578 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35585 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35620 | 7 | — | 0570-back-pause.js |
| resetKeys | 35631 | 5 | — | 0570-back-pause.js |
| resetSheet | 35636 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35661 | 12 | — | 0570-back-pause.js |
| undoReady | 35675 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35679 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35681 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35684 | 7 | — | 0570-back-pause.js |
| resetAll | 35691 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35721 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35730 | 23 | — | 0570-back-pause.js |
| defsOf | 35753 | 1 | — | 0570-back-pause.js |
| namesGone | 35755 | 10 | — | 0570-back-pause.js |
| putBackLater | 35768 | 7 | — | 0570-back-pause.js |
| lostSheet | 35777 | 10 | — | 0570-back-pause.js |
| resetUndo | 35787 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35848 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35857 | 4 | — | 0570-back-pause.js |
| plainObj | 35861 | 1 | — | 0570-back-pause.js |
| keptInner | 35863 | 1 | — | 0570-back-pause.js |
| nameOk | 35865 | 1 | — | 0570-back-pause.js |
| textOk | 35866 | 1 | — | 0570-back-pause.js |
| defVarOk | 35867 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35868 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35871 | 2 | — | 0570-back-pause.js |
| backupValue | 35874 | 56 | — | 0570-back-pause.js |
| backupCheck | 35933 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35982 | 4 | — | 0570-back-pause.js |
| utf8Size | 36007 | 10 | — | 0570-back-pause.js |
| megabytes | 36017 | 1 | — | 0570-back-pause.js |
| groupedInt | 36018 | 1 | — | 0570-back-pause.js |
| backupOver | 36020 | 35 | — | 0570-back-pause.js |
| backupData | 36056 | 24 | — | 0570-back-pause.js |
| backupExport | 36080 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36117 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36131 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36149 | 13 | — | 0570-back-pause.js |
| backupArrived | 36163 | 7 | — | 0570-back-pause.js |
| backupSheet | 36171 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36201 | 1 | — | 0570-back-pause.js |
| defineEach | 36203 | 12 | — | 0570-back-pause.js |
| backupApply | 36215 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36264 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36265 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36298 | 3 | — | 0580-boot.js |
| activeSkin | 36301 | 1 | — | 0580-boot.js |
| skinFace | 36303 | 6 | — | 0580-boot.js |
| openSettingAt | 36310 | 8 | — | 0580-boot.js |
| openThemes | 36319 | 5 | — | 0580-boot.js |
| closeSkinTip | 36329 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36330 | 21 | skinTip | 0580-boot.js |
| tellBars | 36354 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36364 | 7 | — | 0580-boot.js |
| addKeyHint | 36372 | 4 | — | 0580-boot.js |
| syncKeyHints | 36376 | 6 | — | 0580-boot.js |
| fitKeyHints | 36384 | 13 | — | 0580-boot.js |
| applyTheme | 36398 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36429 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36453 | 20 | — | 0580-boot.js |
| chooseLanguage | 36476 | 5 | — | 0580-boot.js |
| langAutoLabel | 36482 | 5 | — | 0580-boot.js |
| langAutoNote | 36487 | 1 | — | 0580-boot.js |
| setLanguage | 36488 | 25 | — | 0580-boot.js |
| boot | 36537 | 29 | — | 0580-boot.js |
| startupMark | 36571 | 8 | — | 0580-boot.js |
| startEngine | 36579 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
