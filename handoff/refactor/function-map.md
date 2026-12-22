# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,586、ページの関数の一番上の関数 1,597、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22772 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30579 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29608 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24157 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22516 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5148 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27466 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25585 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34081 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16322 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13422 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24802 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21602 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32330 | 193 | tools | 0480-tools-1.js |
| openWhole | 8875 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18916 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20595 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31317 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19682 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16545 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21394 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29208 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11192 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25894 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32088 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17110 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16067 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15821 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14119 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21068 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11354 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1615 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2606 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27700 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1489 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10627 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1622 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2112 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2347 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26067 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8009 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2571 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26195 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29481 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1619 | 46 | 2 | keepLine, releaseKept |
| histSel | 1597 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1624 | 7 | 2 | liveCell, liveCellOff |
| page | 1906 | 7 | 2 | setPage, settingsChanged |
| sugData | 12265 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36214 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1597 | 4 | 2 | closeNews, showNews |
| memory | 1599 | 4 | 2 | memAdd, memOp |
| fromBand | 1625 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 520 | 3 | 2 | ansAgain, ansBack |
| committing | 5125 | 3 | 2 | commit, commitWork |
| stopping | 5125 | 3 | 2 | commit, commitWork |
| skinTip | 36279 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1597 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1624 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1695 | 2 | 2 | autoFold, foldKeys |
| refitT | 691 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 772 | 1 | 2 | openSettings, saveSettings |
| livePending | 1623 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5125 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11725 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12265 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34901 | 1 | 2 | clearHistImport, importHistory |
| S | 740 | 79 | 1 | openSettings |
| NF | 811 | 45 | 1 | applyNumFmt |
| commaMode | 811 | 35 | 1 | applyNumFmt |
| engineReady | 3165 | 11 | 1 | startEngine |
| ansNos | 1506 | 8 | 1 | setAnsNos |
| PRO | 1056 | 6 | 1 | proChanged |
| keysFolded | 2156 | 6 | 1 | foldKeys |
| dualKeys | 2112 | 5 | 1 | applyDualKeys |
| histTouching | 1638 | 4 | 1 | histTouchEnd |
| rpnKeys | 2065 | 4 | 1 | buildKeypad |
| digitsSeen | 26910 | 4 | 1 | digitsMark |
| histReveal | 1628 | 3 | 1 | revealHistLine |
| pinch | 1755 | 3 | 1 | bindPinch |
| engineName | 34414 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 530 | 2 | 1 | setAnsFromPage |
| liveRes | 1623 | 2 | 1 | showPreview |
| progEl | 2284 | 2 | 1 | progBand |
| previewTimer | 3165 | 2 | 1 | exprChanged |
| busyTimer | 5125 | 2 | 1 | commitWork |
| flashTimer | 5419 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 691 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 536 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 669 | 1 | — | 0040-settings.js |
| clampText | 670 | 1 | — | 0040-settings.js |
| textFactor | 671 | 1 | — | 0040-settings.js |
| textScale | 672 | 1 | — | 0040-settings.js |
| histScale | 673 | 1 | — | 0040-settings.js |
| wrapMode | 681 | 1 | — | 0040-settings.js |
| wrapChars | 682 | 1 | — | 0040-settings.js |
| applyWrap | 683 | 5 | — | 0040-settings.js |
| applyTextSize | 692 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 708 | 5 | refitT | 0040-settings.js |
| setTextFactor | 715 | 8 | — | 0040-settings.js |
| saveSettings | 773 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 793 | 4 | — | 0050-number-format.js |
| localeFormat | 800 | 11 | — | 0050-number-format.js |
| groupLike | 818 | 14 | — | 0050-number-format.js |
| applyNumFmt | 833 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 863 | 13 | — | 0050-number-format.js |
| isDigit | 876 | 1 | — | 0050-number-format.js |
| ungroupDots | 882 | 4 | — | 0050-number-format.js |
| toInternal | 886 | 10 | — | 0050-number-format.js |
| toDisplay | 897 | 8 | — | 0050-number-format.js |
| mathSource | 921 | 13 | — | 0050-number-format.js |
| commaMath | 935 | 17 | — | 0050-number-format.js |
| decSign | 953 | 1 | — | 0050-number-format.js |
| digitSpaces | 965 | 22 | — | 0050-number-format.js |
| groupedRun | 990 | 11 | — | 0050-number-format.js |
| inverseProblem | 1004 | 7 | — | 0050-number-format.js |
| formatProblem | 1012 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1057 | 8 | — | 0060-pro.js |
| proOffered | 1065 | 1 | — | 0060-pro.js |
| hasPro | 1066 | 1 | — | 0060-pro.js |
| proGate | 1137 | 6 | — | 0060-pro.js |
| maxPrecision | 1143 | 1 | — | 0060-pro.js |
| try3dLeft | 1153 | 4 | — | 0060-pro.js |
| can3d | 1157 | 1 | — | 0060-pro.js |
| may3d | 1159 | 1 | — | 0060-pro.js |
| open3dOk | 1161 | 6 | — | 0060-pro.js |
| startTry3d | 1167 | 6 | — | 0060-pro.js |
| endTry3d | 1174 | 7 | — | 0060-pro.js |
| showTry3d | 1181 | 1 | — | 0060-pro.js |
| trycadLeft | 1186 | 1 | — | 0060-pro.js |
| trycadMark | 1190 | 1 | — | 0060-pro.js |
| trycadWasOn | 1191 | 1 | — | 0060-pro.js |
| cadOk | 1192 | 12 | — | 0060-pro.js |
| endTrycad | 1204 | 6 | — | 0060-pro.js |
| left3d | 1212 | 6 | — | 0060-pro.js |
| reviewApi | 1242 | 4 | — | 0060-pro.js |
| reviewRec | 1246 | 1 | — | 0060-pro.js |
| installTime | 1254 | 6 | — | 0060-pro.js |
| reviewWhy | 1261 | 22 | — | 0060-pro.js |
| reviewMoment | 1284 | 6 | — | 0060-pro.js |
| askReview | 1290 | 6 | — | 0060-pro.js |
| reviewNote | 1296 | 1 | — | 0060-pro.js |
| noteUse | 1302 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1307 | 9 | — | 0060-pro.js |
| reviewDone | 1317 | 7 | — | 0060-pro.js |
| decimalsOnly | 1331 | 1 | — | 0060-pro.js |
| optsFor | 1332 | 4 | — | 0060-pro.js |
| addNotes | 1339 | 4 | — | 0060-pro.js |
| exactBeside | 1346 | 4 | — | 0060-pro.js |
| plainerForms | 1350 | 16 | — | 0060-pro.js |
| engineOpts | 1366 | 7 | — | 0060-pro.js |
| timeLimit | 1396 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1414 | 14 | — | 0070-history.js |
| histLineCheck | 1454 | 16 | — | 0070-history.js |
| validAnsNo | 1470 | 1 | — | 0070-history.js |
| histNoOf | 1488 | 1 | — | 0070-history.js |
| numberLines | 1491 | 6 | histNo | 0070-history.js |
| ansSkip | 1505 | 1 | — | 0070-history.js |
| setAnsNos | 1514 | 4 | ansNos | 0070-history.js |
| ansOf | 1520 | 13 | — | 0070-history.js |
| ansFollowHistory | 1535 | 12 | — | 0070-history.js |
| ansNowIndex | 1548 | 6 | — | 0070-history.js |
| toAsk | 1569 | 1 | — | 0070-history.js |
| askUses | 1570 | 16 | — | 0070-history.js |
| saveHistoryNow | 1587 | 1 | — | 0070-history.js |
| trimHistory | 1590 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1649 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1655 | 1 | — | 0080-elements-1.js |
| histUser | 1656 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1657 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1683 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1698 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1709 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1731 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1737 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1756 | 1 | — | 0080-elements-1.js |
| pinchApply | 1759 | 9 | — | 0080-elements-1.js |
| freezeLong | 1772 | 9 | — | 0080-elements-1.js |
| thawLong | 1781 | 1 | — | 0080-elements-1.js |
| bindPinch | 1782 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1892 | 1 | — | 0080-elements-1.js |
| makeKey | 1931 | 44 | — | 0080-elements-1.js |
| bindPress | 1978 | 26 | — | 0080-elements-1.js |
| openVarPop | 2007 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2021 | 1 | — | 0080-elements-1.js |
| symPage | 2025 | 23 | — | 0080-elements-1.js |
| symFields | 2049 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2066 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2114 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2137 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2138 | 12 | — | 0080-elements-1.js |
| foldKeys | 2157 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2173 | 35 | — | 0080-elements-1.js |
| setPage | 2208 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2221 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2234 | 9 | — | 0080-elements-1.js |
| progOn | 2254 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2255 | 4 | — | 0080-elements-1.js |
| progType | 2260 | 7 | — | 0080-elements-1.js |
| progInt | 2268 | 5 | — | 0080-elements-1.js |
| progParts | 2273 | 11 | — | 0080-elements-1.js |
| progBand | 2285 | 10 | progEl | 0080-elements-1.js |
| progSave | 2295 | 1 | — | 0080-elements-1.js |
| rpnClean | 2311 | 9 | — | 0080-elements-1.js |
| rpnItem | 2321 | 8 | — | 0080-elements-1.js |
| rpnLine | 2330 | 1 | — | 0080-elements-1.js |
| rpnFill | 2332 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2339 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2346 | 1 | — | 0080-elements-1.js |
| rpnSave | 2348 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2349 | 1 | — | 0080-elements-1.js |
| rpnKey | 2353 | 7 | — | 0080-elements-1.js |
| rpnArg | 2363 | 14 | — | 0080-elements-1.js |
| rpnWork | 2380 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2390 | 1 | — | 0080-elements-1.js |
| rpnTake | 2391 | 15 | — | 0080-elements-1.js |
| rpnOp | 2406 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2431 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2442 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2453 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2459 | 7 | — | 0080-elements-1.js |
| rpnShown | 2470 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2483 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2514 | 6 | — | 0080-elements-1.js |
| progRefresh | 2521 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2526 | 37 | — | 0080-elements-1.js |
| offerUndo | 2572 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2577 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2595 | 8 | — | 0080-elements-1.js |
| tgt | 2607 | 1 | — | 0080-elements-1.js |
| targetChanged | 2608 | 1 | — | 0080-elements-1.js |
| boxSelected | 2610 | 1 | — | 0080-elements-1.js |
| insert | 2611 | 32 | — | 0080-elements-1.js |
| naturalKey | 2648 | 17 | — | 0080-elements-1.js |
| naturalMove | 2667 | 11 | — | 0080-elements-1.js |
| mlOn | 2685 | 1 | — | 0080-elements-1.js |
| mlSetup | 2696 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2725 | 1 | — | 0080-elements-1.js |
| mlFromField | 2728 | 12 | — | 0080-elements-1.js |
| mlChanged | 2741 | 12 | — | 0080-elements-1.js |
| mlWords | 2754 | 5 | — | 0080-elements-1.js |
| mlTeX | 2764 | 15 | — | 0080-elements-1.js |
| mlInsert | 2780 | 11 | — | 0080-elements-1.js |
| mlAction | 2792 | 9 | — | 0080-elements-1.js |
| action | 2801 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2891 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3009 | 14 | — | 0080-elements-1.js |
| autosize | 3023 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3045 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3052 | 15 | — | 0080-elements-1.js |
| revealX | 3067 | 15 | — | 0080-elements-1.js |
| focusExpr | 3082 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3100 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3132 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3148 | 7 | — | 0090-elements-2.js |
| normalizeField | 3155 | 7 | — | 0090-elements-2.js |
| noteField | 3172 | 9 | — | 0090-elements-2.js |
| stepField | 3181 | 13 | — | 0090-elements-2.js |
| syncTyping | 3196 | 1 | — | 0090-elements-2.js |
| exprChanged | 3197 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3218 | 1 | — | 0090-elements-2.js |
| updateMathView | 3222 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3252 | 8 | — | 0090-elements-2.js |
| mathMarks | 3263 | 9 | — | 0090-elements-2.js |
| naturalSource | 3275 | 8 | — | 0090-elements-2.js |
| revealAt | 3283 | 10 | — | 0090-elements-2.js |
| revealIn | 3294 | 5 | — | 0090-elements-2.js |
| inputNotes | 3334 | 82 | — | 0090-elements-2.js |
| withNotes | 3417 | 10 | — | 0090-elements-2.js |
| previewFor | 3429 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3456 | 9 | — | 0090-elements-2.js |
| previewRefs | 3468 | 9 | — | 0090-elements-2.js |
| runPreview | 3477 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3513 | 16 | — | 0090-elements-2.js |
| shownText | 3530 | 6 | — | 0090-elements-2.js |
| displayResult | 3536 | 6 | — | 0090-elements-2.js |
| copyResultText | 3544 | 5 | — | 0090-elements-2.js |
| latexOf | 3552 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3586 | 20 | — | 0090-elements-2.js |
| ungroupText | 3608 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3614 | 4 | — | 0090-elements-2.js |
| resultText | 3618 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3629 | 40 | — | 0090-elements-2.js |
| supText | 3682 | 1 | — | 0090-elements-2.js |
| topApprox | 3684 | 13 | — | 0090-elements-2.js |
| resultLines | 3698 | 7 | — | 0090-elements-2.js |
| hasUnits | 3706 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3712 | 7 | — | 0090-elements-2.js |
| numberNodes | 3722 | 41 | — | 0090-elements-2.js |
| plainInto | 3764 | 14 | — | 0090-elements-2.js |
| groupText | 3784 | 14 | — | 0090-elements-2.js |
| mathWords | 3802 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3866 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3897 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3934 | 7 | — | 0090-elements-2.js |
| showResult | 3941 | 20 | — | 0090-elements-2.js |
| showReply | 3961 | 1 | — | 0090-elements-2.js |
| fitLines | 3964 | 27 | — | 0090-elements-2.js |
| isMathWord | 3994 | 1 | — | 0090-elements-2.js |
| mathResult | 3997 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4138 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4139 | 6 | — | 0090-elements-2.js |
| endsOpen | 4146 | 1 | — | 0090-elements-2.js |
| localMessage | 4147 | 13 | — | 0090-elements-2.js |
| sayable | 4168 | 1 | — | 0090-elements-2.js |
| POLE | 4169 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4170 | 1 | — | 0090-elements-2.js |
| typedCall | 4172 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4183 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4196 | 1 | — | 0100-giac-1.js |
| casKind | 4197 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4216 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4228 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4238 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4248 | 10 | — | 0100-giac-1.js |
| casHint | 4259 | 13 | — | 0100-giac-1.js |
| casLoad | 4275 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4279 | 9 | — | 0100-giac-1.js |
| casFailText | 4290 | 1 | — | 0100-giac-1.js |
| casPlain | 4297 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4298 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4303 | 6 | — | 0100-giac-1.js |
| casSame | 4311 | 5 | — | 0100-giac-1.js |
| casNum | 4332 | 6 | — | 0100-giac-1.js |
| casClose | 4340 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4345 | 1 | — | 0100-giac-1.js |
| listOf | 4346 | 1 | — | 0100-giac-1.js |
| casCheck | 4347 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4455 | 5 | — | 0100-giac-1.js |
| casDefinite | 4465 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4517 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4549 | 23 | — | 0100-giac-1.js |
| topSplit | 4573 | 9 | — | 0100-giac-1.js |
| casAngled | 4588 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4594 | 12 | — | 0100-giac-1.js |
| casTry | 4606 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4741 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4760 | 65 | — | 0100-giac-1.js |
| topArgs | 4826 | 10 | — | 0100-giac-1.js |
| orderNote | 4840 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4843 | 1 | — | 0100-giac-1.js |
| engineForm | 4844 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4845 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4846 | 47 | — | 0100-giac-1.js |
| exactAgain | 4904 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4915 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4952 | 15 | — | 0100-giac-1.js |
| quantityName | 4967 | 1 | — | 0100-giac-1.js |
| dimText | 4969 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4981 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4986 | 25 | — | 0100-giac-1.js |
| showPreview | 5019 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5031 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5032 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5033 | 36 | — | 0100-giac-1.js |
| inchHint | 5072 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5083 | 1 | — | 0100-giac-1.js |
| symbolNote | 5086 | 20 | — | 0100-giac-1.js |
| inchNote | 5106 | 11 | — | 0100-giac-1.js |
| cutMessage | 5118 | 6 | — | 0100-giac-1.js |
| commit | 5136 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5148 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5413 | 1 | — | 0100-giac-1.js |
| keptStale | 5414 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5416 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5420 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5427 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5471 | 19 | — | 0100-giac-1.js |
| releaseKept | 5492 | 31 | kept | 0100-giac-1.js |
| keptCut | 5529 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5577 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5601 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5611 | 16 | — | 0100-giac-1.js |
| definitionMade | 5627 | 27 | — | 0100-giac-1.js |
| setInput | 5654 | 8 | — | 0100-giac-1.js |
| hasAns | 5668 | 1 | — | 0110-giac-2.js |
| ansResolved | 5669 | 13 | — | 0110-giac-2.js |
| ansAgain | 5687 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5711 | 7 | — | 0110-giac-2.js |
| announce | 5742 | 7 | — | 0110-giac-2.js |
| formBoxes | 5775 | 1 | — | 0110-giac-2.js |
| cfRow | 5777 | 1 | — | 0110-giac-2.js |
| cfCol | 5778 | 1 | — | 0110-giac-2.js |
| cfOp | 5779 | 1 | — | 0110-giac-2.js |
| cfBig | 5780 | 1 | — | 0110-giac-2.js |
| cfT | 5781 | 1 | — | 0110-giac-2.js |
| cfLbl | 5782 | 1 | — | 0110-giac-2.js |
| textWidth | 5882 | 1 | — | 0110-giac-2.js |
| cfTeX | 5884 | 1 | — | 0110-giac-2.js |
| renderTeX | 5885 | 4 | — | 0110-giac-2.js |
| scanBox | 5893 | 11 | — | 0110-giac-2.js |
| boxText | 5905 | 5 | — | 0110-giac-2.js |
| isName | 5910 | 1 | — | 0110-giac-2.js |
| asUnknown | 5913 | 5 | — | 0110-giac-2.js |
| formUnknown | 5921 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5923 | 9 | — | 0110-giac-2.js |
| formVar | 5933 | 5 | — | 0110-giac-2.js |
| formValue | 5938 | 10 | — | 0110-giac-2.js |
| eqNames | 5949 | 4 | — | 0110-giac-2.js |
| countEq | 5953 | 1 | — | 0110-giac-2.js |
| formProblems | 5955 | 36 | — | 0110-giac-2.js |
| formMissing | 5992 | 9 | — | 0110-giac-2.js |
| openForm | 6002 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6125 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6187 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6211 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6261 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6265 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6300 | 7 | — | 0110-giac-2.js |
| showCellPos | 6307 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6312 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6340 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6350 | 1 | — | 0110-giac-2.js |
| buildEquations | 6351 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6385 | 2 | — | 0110-giac-2.js |
| removeEquation | 6387 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6398 | 6 | — | 0110-giac-2.js |
| eqSide | 6405 | 5 | — | 0110-giac-2.js |
| solveExpr | 6410 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6424 | 4 | — | 0110-giac-2.js |
| closeForm | 6428 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6440 | 4 | — | 0110-giac-2.js |
| focusBox | 6447 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6456 | 11 | — | 0110-giac-2.js |
| formEnter | 6470 | 17 | — | 0110-giac-2.js |
| formChanged | 6487 | 67 | — | 0110-giac-2.js |
| revealResult | 6558 | 14 | — | 0110-giac-2.js |
| formInsert | 6573 | 17 | — | 0110-giac-2.js |
| formCalculate | 6590 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6623 | 8 | — | 0110-giac-2.js |
| formRestore | 6631 | 8 | — | 0110-giac-2.js |
| formRemember | 6640 | 19 | — | 0110-giac-2.js |
| keepDraft | 6662 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6667 | 5 | — | 0110-giac-2.js |
| formStep | 6673 | 14 | — | 0110-giac-2.js |
| formClear | 6687 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6698 | 23 | — | 0110-giac-2.js |
| matrixCells | 6722 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6732 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6745 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6762 | 11 | — | 0110-giac-2.js |
| pasteValue | 6775 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6783 | 10 | — | 0110-giac-2.js |
| pastedValues | 6794 | 12 | — | 0110-giac-2.js |
| pasteText | 6808 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6814 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6881 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6890 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6919 | 27 | — | 0110-giac-2.js |
| parseBlock | 6946 | 17 | — | 0110-giac-2.js |
| formPaste | 6963 | 42 | — | 0110-giac-2.js |
| splitTop | 7007 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7018 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7061 | 8 | — | 0110-giac-2.js |
| hasX | 7075 | 1 | — | 0110-giac-2.js |
| r6 | 7076 | 1 | — | 0110-giac-2.js |
| eqVars | 7077 | 4 | — | 0110-giac-2.js |
| formGraphable | 7081 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7101 | 11 | — | 0110-giac-2.js |
| around | 7112 | 1 | — | 0110-giac-2.js |
| pairText | 7113 | 1 | — | 0110-giac-2.js |
| formGraph | 7114 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7198 | 11 | — | 0120-giac-3.js |
| plotSystem | 7210 | 15 | — | 0120-giac-3.js |
| matrixRows | 7236 | 15 | — | 0120-giac-3.js |
| graphRoute | 7251 | 32 | — | 0120-giac-3.js |
| graphOf | 7283 | 23 | — | 0120-giac-3.js |
| graphLabel | 7307 | 2 | — | 0120-giac-3.js |
| plottable | 7314 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7323 | 1 | — | 0120-giac-3.js |
| beforeClose | 7325 | 4 | — | 0120-giac-3.js |
| selectBox | 7331 | 17 | — | 0120-giac-3.js |
| firstPart | 7350 | 5 | — | 0120-giac-3.js |
| referenceParts | 7368 | 1 | — | 0120-giac-3.js |
| referenceText | 7369 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7370 | 1 | — | 0120-giac-3.js |
| lineRefs | 7372 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7373 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7395 | 16 | — | 0120-giac-3.js |
| rowValue | 7441 | 7 | — | 0120-giac-3.js |
| insertText | 7451 | 7 | — | 0120-giac-3.js |
| wrapValue | 7458 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7472 | 7 | — | 0120-giac-3.js |
| roundHowText | 7480 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7486 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7511 | 4 | — | 0120-giac-3.js |
| halfUlp | 7516 | 5 | — | 0120-giac-3.js |
| keptValue | 7528 | 7 | — | 0120-giac-3.js |
| applyUnc | 7537 | 10 | — | 0120-giac-3.js |
| settlePM | 7551 | 1 | — | 0120-giac-3.js |
| settleUnc | 7556 | 21 | — | 0120-giac-3.js |
| pmRight | 7595 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7596 | 1 | — | 0120-giac-3.js |
| lossKind | 7597 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7612 | 1 | — | 0120-giac-3.js |
| lossFound | 7615 | 17 | — | 0120-giac-3.js |
| settleLoss | 7634 | 31 | — | 0120-giac-3.js |
| lossPreview | 7667 | 6 | — | 0120-giac-3.js |
| decParts | 7675 | 6 | — | 0120-giac-3.js |
| sigDigits | 7682 | 1 | — | 0120-giac-3.js |
| roundSig | 7684 | 12 | — | 0120-giac-3.js |
| decAgree | 7697 | 7 | — | 0120-giac-3.js |
| curPrecision | 7705 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7709 | 1 | — | 0120-giac-3.js |
| ansBack | 7725 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7743 | 1 | — | 0120-giac-3.js |
| bigGet | 7749 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7752 | 1 | — | 0120-giac-3.js |
| bigTried | 7753 | 1 | — | 0120-giac-3.js |
| hpGet | 7754 | 1 | — | 0120-giac-3.js |
| selUnc | 7758 | 5 | — | 0120-giac-3.js |
| lineUsable | 7764 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7766 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7770 | 5 | — | 0120-giac-3.js |
| refApprox | 7776 | 12 | — | 0120-giac-3.js |
| refineRefs | 7792 | 31 | — | 0120-giac-3.js |
| askExact | 7829 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7836 | 10 | — | 0120-giac-3.js |
| knowSure | 7848 | 17 | — | 0120-giac-3.js |
| sureRefs | 7866 | 1 | — | 0120-giac-3.js |
| lineAgain | 7872 | 1 | — | 0120-giac-3.js |
| bigExact | 7873 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7915 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7927 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7933 | 4 | — | 0120-giac-3.js |
| insertResult | 7938 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7976 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7985 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7987 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7993 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7994 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8002 | 1 | — | 0120-giac-3.js |
| renderHistory | 8010 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8049 | 4 | — | 0120-giac-3.js |
| drawOlder | 8053 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8068 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8072 | 12 | — | 0120-giac-3.js |
| historyItem | 8085 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8148 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8174 | 16 | — | 0120-giac-3.js |
| oneItems | 8196 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8197 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8198 | 11 | — | 0120-giac-3.js |
| oneLines | 8209 | 14 | — | 0120-giac-3.js |
| edgeFade | 8225 | 6 | — | 0120-giac-3.js |
| fadeSel | 8235 | 1 | — | 0120-giac-3.js |
| fadesIn | 8236 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8249 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8258 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8284 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8335 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8336 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8344 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8378 | 92 | — | 0120-giac-3.js |
| functionOfX | 8473 | 8 | — | 0120-giac-3.js |
| outerParens | 8482 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8501 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8560 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8570 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8580 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8593 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8597 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8609 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8622 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8625 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8645 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8651 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8652 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8659 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8688 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8689 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8693 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8713 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8828 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8875 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9064 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9129 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9161 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9182 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10294 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10306 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10329 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10336 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10353 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10358 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10370 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10381 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10443 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10482 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10611 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10653 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10660 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10661 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10674 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10675 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10676 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10682 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10708 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10716 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10782 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10824 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10833 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10842 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10851 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10861 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10875 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10891 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10896 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10908 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10909 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10911 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10914 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10921 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10933 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10934 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10936 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10945 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10948 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10959 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10960 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10977 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10993 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11008 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11022 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11023 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11025 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11072 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11090 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11098 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11119 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11120 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11131 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11144 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11178 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11192 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11346 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11355 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11373 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11382 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11403 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11409 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11430 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11436 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11446 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11461 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11493 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11498 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11537 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11566 | 17 | — | 0150-a-line-of-the.js |
| panel | 11585 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11630 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11697 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11705 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11726 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11731 | 14 | — | 0160-examples.js |
| runStarter | 11745 | 6 | nextOpts | 0160-examples.js |
| useExample | 11895 | 5 | — | 0160-examples.js |
| openExamples | 11900 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11934 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11969 | 7 | — | 0170-catalogs.js |
| catName | 12013 | 1 | — | 0170-catalogs.js |
| openCatalog | 12132 | 73 | — | 0170-catalogs.js |
| catalogRow | 12205 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12238 | 11 | — | 0170-catalogs.js |
| useItem | 12249 | 5 | — | 0170-catalogs.js |
| unitText | 12291 | 5 | — | 0170-catalogs.js |
| loadSugData | 12296 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12303 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12331 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12347 | 15 | — | 0170-catalogs.js |
| unitsIn | 12364 | 14 | — | 0170-catalogs.js |
| unitNote | 12378 | 1 | — | 0170-catalogs.js |
| conversionChips | 12394 | 13 | — | 0170-catalogs.js |
| nameChips | 12409 | 40 | — | 0170-catalogs.js |
| unitCategory | 12450 | 4 | — | 0170-catalogs.js |
| showSuggest | 12454 | 11 | — | 0170-catalogs.js |
| applySuggest | 12466 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12487 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12529 | 62 | — | 0170-catalogs.js |
| argContext | 12596 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12614 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12650 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12678 | 1 | — | 0180-plot.js |
| topParts | 12680 | 12 | — | 0180-plot.js |
| topEquals | 12693 | 9 | — | 0180-plot.js |
| lineItems | 12705 | 28 | — | 0180-plot.js |
| equal2dKey | 12737 | 1 | — | 0180-plot.js |
| equal2dFor | 12738 | 9 | — | 0180-plot.js |
| plotItems | 12747 | 7 | — | 0180-plot.js |
| itemDefines | 12757 | 1 | — | 0180-plot.js |
| boxKind | 12771 | 1 | — | 0180-plot.js |
| tRange | 12773 | 1 | — | 0180-plot.js |
| sampleCurve | 12775 | 27 | — | 0180-plot.js |
| marchCells | 12804 | 48 | — | 0180-plot.js |
| gridAxis | 12852 | 1 | — | 0180-plot.js |
| computeImplicit | 12854 | 50 | — | 0180-plot.js |
| implicitWindow | 12905 | 8 | — | 0180-plot.js |
| shownExpr | 12916 | 1 | — | 0180-plot.js |
| setItems | 12917 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12958 | 1 | — | 0190-sliders.js |
| sliderLetters | 12960 | 13 | — | 0190-sliders.js |
| withSliders | 12974 | 4 | — | 0190-sliders.js |
| sliderOf | 12981 | 9 | — | 0190-sliders.js |
| sliderSet | 12990 | 5 | — | 0190-sliders.js |
| sliderValues | 12995 | 5 | — | 0190-sliders.js |
| sliderShown | 13000 | 1 | — | 0190-sliders.js |
| sliderBox | 13003 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13129 | 22 | — | 0190-sliders.js |
| sliderGif | 13153 | 39 | — | 0190-sliders.js |
| frameWithBand | 13193 | 12 | — | 0190-sliders.js |
| closedCurve | 13207 | 6 | — | 0190-sliders.js |
| selfCrossings | 13219 | 35 | — | 0190-sliders.js |
| crossesItself | 13254 | 38 | — | 0190-sliders.js |
| overlapShare | 13295 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13331 | 1 | — | 0190-sliders.js |
| curveValue | 13332 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13348 | 23 | — | 0190-sliders.js |
| computeCurves | 13371 | 12 | — | 0190-sliders.js |
| curvesBox | 13384 | 8 | — | 0190-sliders.js |
| drawCurves | 13392 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13412 | 10 | — | 0190-sliders.js |
| openPlot | 13422 | 200 | — | 0190-sliders.js |
| openPlotWith | 13630 | 30 | — | 0190-sliders.js |
| askEngine | 13666 | 4 | — | 0190-sliders.js |
| numValue | 13674 | 4 | — | 0190-sliders.js |
| exactText | 13679 | 4 | — | 0190-sliders.js |
| withoutC | 13686 | 8 | — | 0190-sliders.js |
| applyPending | 13695 | 45 | — | 0190-sliders.js |
| compute | 13740 | 98 | — | 0190-sliders.js |
| autoView | 13838 | 50 | — | 0190-sliders.js |
| ctlRoom | 13889 | 4 | — | 0190-sliders.js |
| withoutRoom | 13894 | 5 | — | 0190-sliders.js |
| gifRoom | 13900 | 5 | — | 0190-sliders.js |
| niceStep | 13905 | 6 | — | 0190-sliders.js |
| engineNum | 13912 | 3 | — | 0190-sliders.js |
| fmt | 13916 | 7 | — | 0190-sliders.js |
| gridValues | 13925 | 8 | — | 0190-sliders.js |
| viewOk | 13934 | 4 | — | 0190-sliders.js |
| draw | 13938 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14049 | 27 | — | 0190-sliders.js |
| shortValue | 14078 | 10 | — | 0190-sliders.js |
| zoom | 14088 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14119 | 134 | — | 0190-sliders.js |
| showPoint | 14253 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14279 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14327 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14328 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14333 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14349 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14353 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14354 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14369 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14398 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14408 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14429 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14492 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14503 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14514 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14525 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14550 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14565 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14586 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14600 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14619 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14639 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14652 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14681 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14686 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14699 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14709 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14728 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14751 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14757 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14765 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14784 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14815 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14827 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14840 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14842 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14847 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14853 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14854 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14856 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14857 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14864 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14882 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14909 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14977 | 56 | — | 0230-area.js |
| syncAreaBox | 15034 | 8 | — | 0230-area.js |
| setAreaOpen | 15044 | 11 | — | 0230-area.js |
| revToggled | 15057 | 11 | — | 0230-area.js |
| revFailed | 15076 | 6 | — | 0230-area.js |
| revLit | 15082 | 1 | — | 0230-area.js |
| revTo3d | 15083 | 25 | — | 0230-area.js |
| revHint | 15110 | 13 | — | 0230-area.js |
| revReady | 15125 | 7 | — | 0230-area.js |
| buildShapes | 15136 | 27 | — | 0230-area.js |
| buildShapes2d | 15163 | 1 | — | 0230-area.js |
| drawShape2d | 15166 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15177 | 19 | — | 0230-area.js |
| areaG | 15196 | 1 | — | 0230-area.js |
| areaTyped | 15200 | 1 | — | 0230-area.js |
| areaPairChanged | 15201 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15271 | 16 | — | 0230-area.js |
| findCrossings | 15291 | 34 | — | 0230-area.js |
| crossingsOver | 15328 | 12 | — | 0230-area.js |
| niceNumber | 15342 | 14 | — | 0230-area.js |
| short | 15356 | 1 | — | 0230-area.js |
| numberPart | 15358 | 4 | — | 0230-area.js |
| splitRoots | 15363 | 8 | — | 0230-area.js |
| computeArea | 15374 | 10 | — | 0230-area.js |
| areaKey | 15385 | 4 | — | 0230-area.js |
| showAreaMode | 15389 | 7 | — | 0230-area.js |
| setAreaMode | 15396 | 11 | — | 0230-area.js |
| revealArea | 15408 | 9 | — | 0230-area.js |
| computeAreaOnly | 15418 | 75 | — | 0230-area.js |
| seriesY | 15495 | 11 | — | 0230-area.js |
| drawArea | 15506 | 88 | — | 0230-area.js |
| fmtK | 15595 | 5 | — | 0230-area.js |
| revState | 15601 | 4 | — | 0230-area.js |
| revUndoable | 15605 | 12 | — | 0230-area.js |
| revRestore | 15617 | 7 | — | 0230-area.js |
| revOpen | 15625 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15647 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15652 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15664 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15667 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15681 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15715 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15722 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15730 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15750 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15760 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15764 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15819 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15821 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15959 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15986 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16067 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16211 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16243 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16256 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16272 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16273 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16275 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16287 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16300 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16307 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16311 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16322 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16528 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16545 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16711 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16729 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16732 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16756 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16776 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16783 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16808 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16821 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16887 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17001 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17036 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17049 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17079 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17101 | 1 | — | 0260-volume.js |
| shapeTo3d | 17103 | 7 | — | 0260-volume.js |
| buildVolume3d | 17110 | 143 | — | 0260-volume.js |
| volumeAuto | 17255 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17267 | 6 | — | 0260-volume.js |
| drawSphere | 17275 | 25 | — | 0260-volume.js |
| clearVolume | 17301 | 8 | — | 0260-volume.js |
| setVolumeShade | 17311 | 15 | — | 0260-volume.js |
| solidNow | 17334 | 7 | — | 0260-volume.js |
| showSolidValues | 17341 | 17 | — | 0260-volume.js |
| solidRefresh | 17359 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17364 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17371 | 30 | — | 0260-volume.js |
| volumeSetup | 17402 | 10 | — | 0260-volume.js |
| realRegion | 17422 | 10 | — | 0260-volume.js |
| findRealRegion | 17432 | 58 | — | 0260-volume.js |
| signChanges | 17491 | 9 | — | 0260-volume.js |
| polar | 17500 | 1 | — | 0260-volume.js |
| regionExpr | 17503 | 6 | — | 0260-volume.js |
| regionNumeric | 17511 | 10 | — | 0260-volume.js |
| regionDigits | 17522 | 1 | — | 0260-volume.js |
| regionExact | 17528 | 1 | — | 0260-volume.js |
| regionIntegral | 17531 | 9 | — | 0260-volume.js |
| aboutValue | 17541 | 1 | — | 0260-volume.js |
| computeVolume | 17544 | 32 | — | 0260-volume.js |
| encOffer | 17579 | 9 | — | 0260-volume.js |
| computeSurface | 17590 | 64 | — | 0260-volume.js |
| encD | 17677 | 1 | — | 0260-volume.js |
| encGrid | 17679 | 5 | — | 0260-volume.js |
| encParts | 17685 | 22 | — | 0260-volume.js |
| encEdge | 17709 | 14 | — | 0260-volume.js |
| nearSimples | 17724 | 12 | — | 0260-volume.js |
| nearSimple | 17736 | 1 | — | 0260-volume.js |
| shiftSq | 17738 | 1 | — | 0260-volume.js |
| encValues | 17740 | 1 | — | 0260-volume.js |
| encRound | 17742 | 39 | — | 0260-volume.js |
| encRect | 17783 | 33 | — | 0260-volume.js |
| encSum | 17818 | 28 | — | 0260-volume.js |
| encNumeric | 17848 | 6 | — | 0260-volume.js |
| encText | 17855 | 12 | — | 0260-volume.js |
| encExpr | 17869 | 13 | — | 0260-volume.js |
| encIntegral | 17884 | 20 | — | 0260-volume.js |
| encRegion | 17907 | 34 | — | 0260-volume.js |
| computeEnclosed | 17942 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18032 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18033 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18046 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18058 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18079 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18081 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18180 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18252 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18269 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18269 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18271 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18278 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18293 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18301 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18307 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18341 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18351 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18363 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18447 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18453 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18462 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18535 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18537 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18546 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18571 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18602 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18668 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18688 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18701 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18712 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18713 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18769 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18770 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18776 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18800 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18809 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18840 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18847 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18850 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18857 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18875 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18879 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18903 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18910 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18915 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18916 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19100 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19113 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19163 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19171 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19187 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19221 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19239 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19240 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19247 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19253 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19265 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19270 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19285 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19304 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19325 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19375 | 10 | — | 0290-3d-plot-1.js |
| labText | 19386 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19389 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19390 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19401 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19416 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19421 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19440 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19455 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19484 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19486 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19488 | 1 | — | 0290-3d-plot-1.js |
| digits | 19490 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19500 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19504 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19511 | 29 | — | 0290-3d-plot-1.js |
| digText | 19541 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19550 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19552 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19554 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19558 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19570 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19650 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19659 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19675 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19682 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19855 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19882 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19911 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19932 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19944 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19957 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19970 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20030 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20033 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20062 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20140 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20171 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20213 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20259 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20266 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20272 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20281 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20286 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20294 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20298 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20299 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20300 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20308 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20360 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20384 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20441 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20471 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20502 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20526 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20533 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20588 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20595 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20806 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20825 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20868 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20871 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20872 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20874 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20878 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20884 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20999 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21048 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21068 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21203 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21216 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21273 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21394 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21559 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21602 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21802 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21823 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21825 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21836 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21855 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21886 | 1 | — | 0310-3d-plot-3.js |
| pp | 21888 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21891 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21898 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21908 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21915 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21953 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21993 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22001 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22008 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22038 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22040 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22047 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22064 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22078 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22153 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22268 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22338 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22367 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22420 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22445 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22504 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22516 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22768 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22772 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23555 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23568 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23589 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23620 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23841 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23843 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23859 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23865 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23877 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23890 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23923 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23937 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23957 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23980 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24004 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24025 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24040 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24060 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24085 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24095 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24118 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24131 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24157 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24687 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24693 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24695 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24714 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24772 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24776 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24782 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24790 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24802 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25005 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25008 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25011 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25012 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25013 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25039 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25046 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25058 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25067 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25087 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25110 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25116 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25120 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25139 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25177 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25221 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25255 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25257 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25258 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25266 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25278 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25291 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25303 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25314 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25333 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25346 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25368 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25375 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25387 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25392 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25437 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25465 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25480 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25517 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25585 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25798 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25823 | 14 | — | 0380-user-definitions.js |
| noteNames | 25838 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25854 | 26 | — | 0380-user-definitions.js |
| renameDef | 25884 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25893 | 1 | — | 0380-user-definitions.js |
| openDefs | 25894 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26041 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26049 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26068 | 9 | — | 0390-exchange-rates.js |
| openRates | 26077 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26111 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26121 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26122 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26131 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26142 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26152 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26196 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26217 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26229 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26242 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26255 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26256 | 28 | — | 0400-history-search-selection.js |
| selKey | 26289 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26290 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26314 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26339 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26347 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26375 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26383 | 12 | — | 0400-history-search-selection.js |
| selMore | 26395 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26468 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26473 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26485 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26486 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26502 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26511 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26536 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26561 | 12 | — | 0410-memory-keys.js |
| showMemory | 26573 | 6 | — | 0410-memory-keys.js |
| memOp | 26585 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26602 | 3 | — | 0410-memory-keys.js |
| memAdd | 26605 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26655 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26672 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26682 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26688 | 5 | — | 0420-what-is-new.js |
| closeNews | 26695 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26696 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26741 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26764 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26765 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26768 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26779 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26781 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26810 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26820 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26825 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26834 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26884 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26886 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26902 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26911 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26920 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26938 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26960 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26978 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26987 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27004 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27007 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27013 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27022 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27032 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27043 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27067 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27088 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27089 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27103 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27115 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27130 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27234 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27241 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27269 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27275 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27284 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27291 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27300 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27305 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27310 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27311 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27312 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27321 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27326 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27337 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27344 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27368 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27371 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27388 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27419 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27426 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27429 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27432 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27436 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27447 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27466 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27685 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27703 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27705 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27713 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27716 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27725 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27732 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27739 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27767 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27768 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27772 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27784 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27798 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27860 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27893 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27982 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27995 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28028 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28091 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28093 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28129 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28136 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28138 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28141 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28142 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28144 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28147 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28162 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28175 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28189 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28250 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28260 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28270 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28373 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28448 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28498 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28571 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28611 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28616 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28622 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28680 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28689 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28710 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28711 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28716 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28717 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28763 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28778 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28782 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28788 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28794 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28840 | 1 | — | 0450-conversion.js |
| fuelFrom | 28841 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28844 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28863 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28865 | 5 | — | 0460-statistics-1.js |
| statNum | 28871 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28886 | 5 | — | 0460-statistics-1.js |
| statVal | 28895 | 4 | — | 0460-statistics-1.js |
| statPlain | 28907 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28918 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28930 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28942 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28955 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28962 | 4 | — | 0460-statistics-1.js |
| statMedian | 28972 | 1 | — | 0460-statistics-1.js |
| statSum | 28976 | 5 | — | 0460-statistics-1.js |
| statOne | 28982 | 17 | — | 0460-statistics-1.js |
| allSame | 29002 | 1 | — | 0460-statistics-1.js |
| statLine | 29005 | 17 | — | 0460-statistics-1.js |
| statR2 | 29024 | 10 | — | 0460-statistics-1.js |
| statModels | 29035 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29154 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29164 | 14 | — | 0460-statistics-1.js |
| slipKey | 29206 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29208 | 155 | — | 0460-statistics-1.js |
| importDecode | 29378 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29395 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29416 | 7 | — | 0460-statistics-1.js |
| importParse | 29424 | 33 | — | 0460-statistics-1.js |
| importFailText | 29457 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29468 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29483 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29558 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29582 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29588 | 2 | — | 0460-statistics-1.js |
| noteWord | 29592 | 1 | — | 0460-statistics-1.js |
| noteUses | 29594 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29608 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30284 | 9 | — | 0460-statistics-1.js |
| DISTS | 30294 | 7 | — | 0460-statistics-1.js |
| distCheck | 30303 | 7 | — | 0460-statistics-1.js |
| distPdf | 30311 | 14 | — | 0460-statistics-1.js |
| distMoments | 30346 | 7 | — | 0470-statistics-2.js |
| distRange | 30353 | 8 | — | 0470-statistics-2.js |
| distExpr | 30367 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30384 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30427 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30455 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30471 | 8 | — | 0470-statistics-2.js |
| tickNum | 30479 | 1 | — | 0470-statistics-2.js |
| binStep | 30483 | 10 | — | 0470-statistics-2.js |
| statPoly | 30494 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30515 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30517 | 1 | — | 0470-statistics-2.js |
| statsNow | 30523 | 1 | — | 0470-statistics-2.js |
| statsWith | 30530 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30542 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30565 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30579 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31317 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31699 | 1 | — | 0480-tools-1.js |
| toolMatches | 31700 | 6 | — | 0480-tools-1.js |
| toolTexts | 31711 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31724 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31733 | 4 | — | 0480-tools-1.js |
| toolMoment | 31742 | 1 | — | 0480-tools-1.js |
| toolCopy | 31743 | 1 | — | 0480-tools-1.js |
| toolKeep | 31744 | 1 | — | 0480-tools-1.js |
| toolMemo | 31746 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31747 | 1 | — | 0480-tools-1.js |
| itApi | 31748 | 8 | — | 0480-tools-1.js |
| loadCAD | 31757 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31763 | 4 | — | 0480-tools-1.js |
| cadApi | 31767 | 12 | — | 0480-tools-1.js |
| openCAD | 31779 | 4 | — | 0480-tools-1.js |
| pickCad | 31785 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31810 | 8 | — | 0480-tools-1.js |
| cadArrived | 31818 | 26 | — | 0480-tools-1.js |
| loadAR | 31845 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31848 | 4 | — | 0480-tools-1.js |
| arApi | 31854 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31861 | 3 | — | 0480-tools-1.js |
| loadTech | 31867 | 4 | — | 0480-tools-1.js |
| jsonOf | 31871 | 1 | — | 0480-tools-1.js |
| techApi | 31872 | 23 | — | 0480-tools-1.js |
| openTech | 31895 | 3 | — | 0480-tools-1.js |
| addToolLine | 31900 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31914 | 1 | — | 0480-tools-1.js |
| itKindOf | 31919 | 15 | — | 0480-tools-1.js |
| itWork | 31934 | 4 | — | 0480-tools-1.js |
| itPreview | 31939 | 8 | — | 0480-tools-1.js |
| itCommit | 31948 | 8 | — | 0480-tools-1.js |
| updateItBand | 31959 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31975 | 3 | — | 0480-tools-1.js |
| useTool | 31978 | 11 | — | 0480-tools-1.js |
| toolRow | 31989 | 5 | — | 0480-tools-1.js |
| openTools | 31994 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32060 | 2 | — | 0480-tools-1.js |
| PV | 32063 | 23 | — | 0480-tools-1.js |
| PHYS | 32088 | 144 | — | 0480-tools-1.js |
| sigDigits | 32233 | 8 | — | 0480-tools-1.js |
| sigRound | 32243 | 13 | — | 0480-tools-1.js |
| unitShow | 32257 | 1 | — | 0480-tools-1.js |
| supNum | 32258 | 1 | — | 0480-tools-1.js |
| unitDim | 32261 | 8 | — | 0480-tools-1.js |
| physValue | 32271 | 11 | — | 0480-tools-1.js |
| physParse | 32283 | 6 | — | 0480-tools-1.js |
| physSolve | 32290 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32330 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32531 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32532 | 1 | — | 0480-tools-1.js |
| prRng | 32535 | 5 | — | 0480-tools-1.js |
| prGcd | 32540 | 1 | — | 0480-tools-1.js |
| prQ | 32541 | 1 | — | 0480-tools-1.js |
| prQtext | 32542 | 1 | — | 0480-tools-1.js |
| prPoly | 32545 | 9 | — | 0480-tools-1.js |
| prMake | 32555 | 75 | — | 0480-tools-1.js |
| prSteps | 32631 | 1 | — | 0480-tools-1.js |
| prAsk | 32632 | 6 | — | 0480-tools-1.js |
| prAnswer | 32639 | 8 | — | 0480-tools-1.js |
| prParts | 32648 | 7 | — | 0480-tools-1.js |
| prJudge | 32656 | 23 | — | 0480-tools-1.js |
| prHint | 32680 | 11 | — | 0480-tools-1.js |
| prRedo | 32691 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32692 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32693 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32697 | 2 | — | 0480-tools-1.js |
| prIsIT | 32699 | 1 | — | 0480-tools-1.js |
| prSub | 32700 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32701 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32702 | 76 | — | 0480-tools-1.js |
| prAskIT | 32778 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32804 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32816 | 18 | — | 0480-tools-1.js |
| prHintIT | 32835 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32863 | 32 | — | 0480-tools-1.js |
| itGoName | 33011 | 6 | — | 0490-tools-2.js |
| itGo | 33017 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33022 | 23 | — | 0490-tools-2.js |
| openITIndex | 33045 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33059 | 13 | — | 0490-tools-2.js |
| prPrint | 33072 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33082 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33192 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33276 | 1 | — | 0490-tools-2.js |
| cardOf | 33285 | 1 | — | 0490-tools-2.js |
| levelName | 33286 | 1 | — | 0490-tools-2.js |
| openLearn | 33287 | 30 | — | 0490-tools-2.js |
| cardGraph | 33318 | 34 | — | 0490-tools-2.js |
| cardExample | 33356 | 18 | — | 0490-tools-2.js |
| cardSection | 33374 | 1 | — | 0490-tools-2.js |
| symLearned | 33391 | 1 | — | 0490-tools-2.js |
| symDictInto | 33392 | 26 | — | 0490-tools-2.js |
| symExample | 33422 | 7 | — | 0490-tools-2.js |
| symSlider | 33430 | 25 | — | 0490-tools-2.js |
| openSymCard | 33456 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33483 | 33 | — | 0490-tools-2.js |
| openCard | 33517 | 34 | — | 0490-tools-2.js |
| autoArgs | 33552 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33562 | 27 | — | 0490-tools-2.js |
| keyWhere | 33593 | 8 | — | 0490-tools-2.js |
| howShown | 33601 | 1 | — | 0490-tools-2.js |
| howGo | 33602 | 1 | — | 0490-tools-2.js |
| howRow | 33603 | 9 | — | 0490-tools-2.js |
| cardForLine | 33613 | 24 | — | 0490-tools-2.js |
| cardKeys | 33638 | 1 | — | 0490-tools-2.js |
| cardHow | 33643 | 7 | — | 0490-tools-2.js |
| lsE | 33651 | 1 | — | 0490-tools-2.js |
| lsS | 33652 | 1 | — | 0490-tools-2.js |
| lessonFill | 33663 | 10 | — | 0490-tools-2.js |
| prHow | 33674 | 1 | — | 0490-tools-2.js |
| unitSheet | 33677 | 10 | — | 0490-tools-2.js |
| newestLine | 33690 | 1 | — | 0490-tools-2.js |
| openToolId | 33691 | 1 | — | 0490-tools-2.js |
| open3dTry | 33692 | 7 | — | 0490-tools-2.js |
| needLine | 33699 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33700 | 36 | — | 0490-tools-2.js |
| openAppCard | 33736 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33755 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33760 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33768 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33780 | 8 | — | 0500-lists.js |
| openLists | 33788 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33798 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33864 | 2 | — | 0510-result-actions.js |
| copyActs | 33866 | 1 | — | 0510-result-actions.js |
| valueSheet | 33867 | 6 | — | 0510-result-actions.js |
| resultSheet | 33881 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33894 | 7 | — | 0510-result-actions.js |
| keepResult | 33908 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34081 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34286 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34323 | 10 | — | 0520-settings.js |
| fitBar | 34339 | 8 | — | 0520-settings.js |
| fitEntry | 34357 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34373 | 10 | — | 0520-settings.js |
| precisionSheet | 34384 | 14 | — | 0520-settings.js |
| cycle | 34398 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34424 | 5 | — | 0530-about.js |
| shareApp | 34430 | 6 | — | 0530-about.js |
| sendFeedback | 34438 | 9 | — | 0530-about.js |
| openAbout | 34447 | 51 | — | 0530-about.js |
| loadLicenses | 34499 | 10 | — | 0530-about.js |
| openLicenses | 34509 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34539 | 1 | — | 0540-pro.js |
| proPrompt | 34545 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34582 | 5 | — | 0540-pro.js |
| openTerms | 34590 | 1 | — | 0540-pro.js |
| cautionLine | 34596 | 4 | — | 0540-pro.js |
| joinSentences | 34601 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34606 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34618 | 1 | — | 0540-pro.js |
| PRO_LINE | 34620 | 24 | — | 0540-pro.js |
| PRO_INFO | 34645 | 32 | — | 0540-pro.js |
| proFeatures | 34681 | 7 | — | 0540-pro.js |
| proIco | 34711 | 6 | — | 0540-pro.js |
| freeFeatures | 34718 | 6 | — | 0540-pro.js |
| openPro | 34724 | 7 | — | 0540-pro.js |
| proStrip | 34735 | 18 | — | 0540-pro.js |
| fillPro | 34753 | 78 | — | 0540-pro.js |
| buyPro | 34831 | 4 | — | 0540-pro.js |
| restorePro | 34835 | 5 | — | 0540-pro.js |
| proChanged | 34841 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34857 | 30 | — | 0550-export.js |
| plainNumber | 34892 | 4 | — | 0550-export.js |
| clearHistImport | 34904 | 4 | histImport | 0550-export.js |
| importHistory | 34908 | 6 | histImport | 0550-export.js |
| csvContext | 34929 | 6 | — | 0550-export.js |
| readContext | 34935 | 13 | — | 0550-export.js |
| mapSnapshot | 34948 | 1 | — | 0550-export.js |
| fitFormOk | 34953 | 1 | — | 0550-export.js |
| histArith | 34959 | 28 | — | 0550-export.js |
| histValueOk | 34987 | 1 | — | 0550-export.js |
| histDec | 34995 | 1 | — | 0550-export.js |
| histKindCell | 35003 | 1 | — | 0550-export.js |
| histValueCell | 35010 | 1 | — | 0550-export.js |
| histSolFits | 35013 | 9 | — | 0550-export.js |
| histValueFits | 35025 | 21 | — | 0550-export.js |
| histToolFromFile | 35050 | 15 | — | 0550-export.js |
| histKeyExpr | 35066 | 1 | — | 0550-export.js |
| histFromComma | 35068 | 7 | — | 0550-export.js |
| histFromFile | 35079 | 6 | — | 0550-export.js |
| histExprFromFile | 35088 | 4 | — | 0550-export.js |
| histMinute | 35094 | 1 | — | 0550-export.js |
| histFileSame | 35107 | 23 | — | 0550-export.js |
| histAnswerKey | 35133 | 6 | — | 0550-export.js |
| histSameLine | 35142 | 2 | — | 0550-export.js |
| renumberRead | 35148 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35163 | 6 | — | 0550-export.js |
| parseHistoryFile | 35170 | 91 | — | 0550-export.js |
| histCsvKey | 35286 | 1 | — | 0550-export.js |
| readHistoryFile | 35295 | 85 | histPinned | 0550-export.js |
| historyFileText | 35384 | 1 | — | 0550-export.js |
| exportHistory | 35387 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35418 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35423 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35431 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35441 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35447 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35456 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35474 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35504 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35527 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35534 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35569 | 7 | — | 0570-back-pause.js |
| resetKeys | 35580 | 5 | — | 0570-back-pause.js |
| resetSheet | 35585 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35610 | 12 | — | 0570-back-pause.js |
| undoReady | 35624 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35628 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35630 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35633 | 7 | — | 0570-back-pause.js |
| resetAll | 35640 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35670 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35679 | 23 | — | 0570-back-pause.js |
| defsOf | 35702 | 1 | — | 0570-back-pause.js |
| namesGone | 35704 | 10 | — | 0570-back-pause.js |
| putBackLater | 35717 | 7 | — | 0570-back-pause.js |
| lostSheet | 35726 | 10 | — | 0570-back-pause.js |
| resetUndo | 35736 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35797 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35806 | 4 | — | 0570-back-pause.js |
| plainObj | 35810 | 1 | — | 0570-back-pause.js |
| keptInner | 35812 | 1 | — | 0570-back-pause.js |
| nameOk | 35814 | 1 | — | 0570-back-pause.js |
| textOk | 35815 | 1 | — | 0570-back-pause.js |
| defVarOk | 35816 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35817 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35820 | 2 | — | 0570-back-pause.js |
| backupValue | 35823 | 56 | — | 0570-back-pause.js |
| backupCheck | 35882 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35931 | 4 | — | 0570-back-pause.js |
| utf8Size | 35956 | 10 | — | 0570-back-pause.js |
| megabytes | 35966 | 1 | — | 0570-back-pause.js |
| groupedInt | 35967 | 1 | — | 0570-back-pause.js |
| backupOver | 35969 | 35 | — | 0570-back-pause.js |
| backupData | 36005 | 24 | — | 0570-back-pause.js |
| backupExport | 36029 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36066 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36080 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36098 | 13 | — | 0570-back-pause.js |
| backupArrived | 36112 | 7 | — | 0570-back-pause.js |
| backupSheet | 36120 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36150 | 1 | — | 0570-back-pause.js |
| defineEach | 36152 | 12 | — | 0570-back-pause.js |
| backupApply | 36164 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36215 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36216 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36249 | 3 | — | 0580-boot.js |
| activeSkin | 36252 | 1 | — | 0580-boot.js |
| skinFace | 36254 | 6 | — | 0580-boot.js |
| openSettingAt | 36261 | 8 | — | 0580-boot.js |
| openThemes | 36270 | 5 | — | 0580-boot.js |
| closeSkinTip | 36280 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36281 | 21 | skinTip | 0580-boot.js |
| tellBars | 36305 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36315 | 7 | — | 0580-boot.js |
| addKeyHint | 36323 | 4 | — | 0580-boot.js |
| syncKeyHints | 36327 | 6 | — | 0580-boot.js |
| fitKeyHints | 36335 | 13 | — | 0580-boot.js |
| applyTheme | 36349 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36380 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36404 | 20 | — | 0580-boot.js |
| chooseLanguage | 36427 | 5 | — | 0580-boot.js |
| langAutoLabel | 36433 | 5 | — | 0580-boot.js |
| langAutoNote | 36438 | 1 | — | 0580-boot.js |
| setLanguage | 36439 | 25 | — | 0580-boot.js |
| boot | 36488 | 28 | — | 0580-boot.js |
| startupMark | 36521 | 8 | — | 0580-boot.js |
| startEngine | 36529 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
