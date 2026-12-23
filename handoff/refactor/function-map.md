# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,650、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22825 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30634 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29663 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24211 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5203 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22569 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27521 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25639 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34143 | 205 | settings | 0520-settings.js |
| openPlot | 13457 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16375 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24856 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21655 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32392 | 193 | tools | 0480-tools-1.js |
| openWhole | 8892 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18969 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31372 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20648 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19735 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16598 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21447 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29263 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11206 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25948 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32146 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17163 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16120 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15874 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14159 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21121 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11368 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1692 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2683 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27755 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1566 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10628 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1699 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2189 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2424 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26121 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8026 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2648 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26249 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29536 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1696 | 46 | 2 | keepLine, releaseKept |
| histSel | 1674 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1701 | 7 | 2 | liveCell, liveCellOff |
| page | 1983 | 7 | 2 | setPage, settingsChanged |
| sugData | 12282 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36278 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1674 | 4 | 2 | closeNews, showNews |
| memory | 1676 | 4 | 2 | memAdd, memOp |
| fromBand | 1702 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 543 | 3 | 2 | ansAgain, ansBack |
| committing | 5180 | 3 | 2 | commit, commitWork |
| stopping | 5180 | 3 | 2 | commit, commitWork |
| skinTip | 36343 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1674 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1701 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1772 | 2 | 2 | autoFold, foldKeys |
| refitT | 762 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 843 | 1 | 2 | openSettings, saveSettings |
| livePending | 1700 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5180 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11741 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12282 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34964 | 1 | 2 | clearHistImport, importHistory |
| S | 811 | 80 | 1 | openSettings |
| NF | 882 | 45 | 1 | applyNumFmt |
| commaMode | 882 | 35 | 1 | applyNumFmt |
| engineReady | 3248 | 11 | 1 | startEngine |
| ansNos | 1583 | 8 | 1 | setAnsNos |
| PRO | 1133 | 6 | 1 | proChanged |
| keysFolded | 2233 | 6 | 1 | foldKeys |
| dualKeys | 2189 | 5 | 1 | applyDualKeys |
| histTouching | 1715 | 4 | 1 | histTouchEnd |
| rpnKeys | 2142 | 4 | 1 | buildKeypad |
| digitsSeen | 26965 | 4 | 1 | digitsMark |
| histReveal | 1705 | 3 | 1 | revealHistLine |
| pinch | 1832 | 3 | 1 | bindPinch |
| engineName | 34477 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 553 | 2 | 1 | setAnsFromPage |
| liveRes | 1700 | 2 | 1 | showPreview |
| progEl | 2361 | 2 | 1 | progBand |
| previewTimer | 3248 | 2 | 1 | exprChanged |
| busyTimer | 5180 | 2 | 1 | commitWork |
| flashTimer | 5477 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 762 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 559 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 740 | 1 | — | 0040-settings.js |
| clampText | 741 | 1 | — | 0040-settings.js |
| textFactor | 742 | 1 | — | 0040-settings.js |
| textScale | 743 | 1 | — | 0040-settings.js |
| histScale | 744 | 1 | — | 0040-settings.js |
| wrapMode | 752 | 1 | — | 0040-settings.js |
| wrapChars | 753 | 1 | — | 0040-settings.js |
| applyWrap | 754 | 5 | — | 0040-settings.js |
| applyTextSize | 763 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 779 | 5 | refitT | 0040-settings.js |
| setTextFactor | 786 | 8 | — | 0040-settings.js |
| saveSettings | 844 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 864 | 4 | — | 0050-number-format.js |
| localeFormat | 871 | 11 | — | 0050-number-format.js |
| groupLike | 889 | 14 | — | 0050-number-format.js |
| applyNumFmt | 904 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 936 | 14 | — | 0050-number-format.js |
| isDigit | 950 | 1 | — | 0050-number-format.js |
| ungroupDots | 956 | 5 | — | 0050-number-format.js |
| toInternal | 961 | 10 | — | 0050-number-format.js |
| basedPoint | 972 | 1 | — | 0050-number-format.js |
| toDisplay | 974 | 8 | — | 0050-number-format.js |
| mathSource | 999 | 13 | — | 0050-number-format.js |
| commaMath | 1013 | 17 | — | 0050-number-format.js |
| decSign | 1031 | 1 | — | 0050-number-format.js |
| digitSpaces | 1043 | 22 | — | 0050-number-format.js |
| groupedRun | 1068 | 11 | — | 0050-number-format.js |
| barsProblem | 1082 | 5 | — | 0050-number-format.js |
| formatProblem | 1088 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1134 | 8 | — | 0060-pro.js |
| proOffered | 1142 | 1 | — | 0060-pro.js |
| hasPro | 1143 | 1 | — | 0060-pro.js |
| proGate | 1214 | 6 | — | 0060-pro.js |
| maxPrecision | 1220 | 1 | — | 0060-pro.js |
| try3dLeft | 1230 | 4 | — | 0060-pro.js |
| can3d | 1234 | 1 | — | 0060-pro.js |
| may3d | 1236 | 1 | — | 0060-pro.js |
| open3dOk | 1238 | 6 | — | 0060-pro.js |
| startTry3d | 1244 | 6 | — | 0060-pro.js |
| endTry3d | 1251 | 7 | — | 0060-pro.js |
| showTry3d | 1258 | 1 | — | 0060-pro.js |
| trycadLeft | 1263 | 1 | — | 0060-pro.js |
| trycadMark | 1267 | 1 | — | 0060-pro.js |
| trycadWasOn | 1268 | 1 | — | 0060-pro.js |
| cadOk | 1269 | 12 | — | 0060-pro.js |
| endTrycad | 1281 | 6 | — | 0060-pro.js |
| left3d | 1289 | 6 | — | 0060-pro.js |
| reviewApi | 1319 | 4 | — | 0060-pro.js |
| reviewRec | 1323 | 1 | — | 0060-pro.js |
| installTime | 1331 | 6 | — | 0060-pro.js |
| reviewWhy | 1338 | 22 | — | 0060-pro.js |
| reviewMoment | 1361 | 6 | — | 0060-pro.js |
| askReview | 1367 | 6 | — | 0060-pro.js |
| reviewNote | 1373 | 1 | — | 0060-pro.js |
| noteUse | 1379 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1384 | 9 | — | 0060-pro.js |
| reviewDone | 1394 | 7 | — | 0060-pro.js |
| decimalsOnly | 1408 | 1 | — | 0060-pro.js |
| optsFor | 1409 | 4 | — | 0060-pro.js |
| addNotes | 1416 | 4 | — | 0060-pro.js |
| exactBeside | 1423 | 4 | — | 0060-pro.js |
| plainerForms | 1427 | 16 | — | 0060-pro.js |
| engineOpts | 1443 | 7 | — | 0060-pro.js |
| timeLimit | 1473 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1491 | 14 | — | 0070-history.js |
| histLineCheck | 1531 | 16 | — | 0070-history.js |
| validAnsNo | 1547 | 1 | — | 0070-history.js |
| histNoOf | 1565 | 1 | — | 0070-history.js |
| numberLines | 1568 | 6 | histNo | 0070-history.js |
| ansSkip | 1582 | 1 | — | 0070-history.js |
| setAnsNos | 1591 | 4 | ansNos | 0070-history.js |
| ansOf | 1597 | 13 | — | 0070-history.js |
| ansFollowHistory | 1612 | 12 | — | 0070-history.js |
| ansNowIndex | 1625 | 6 | — | 0070-history.js |
| toAsk | 1646 | 1 | — | 0070-history.js |
| askUses | 1647 | 16 | — | 0070-history.js |
| saveHistoryNow | 1664 | 1 | — | 0070-history.js |
| trimHistory | 1667 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1726 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1732 | 1 | — | 0080-elements-1.js |
| histUser | 1733 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1734 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1760 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1775 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1786 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1808 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1814 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1833 | 1 | — | 0080-elements-1.js |
| pinchApply | 1836 | 9 | — | 0080-elements-1.js |
| freezeLong | 1849 | 9 | — | 0080-elements-1.js |
| thawLong | 1858 | 1 | — | 0080-elements-1.js |
| bindPinch | 1859 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1969 | 1 | — | 0080-elements-1.js |
| makeKey | 2008 | 44 | — | 0080-elements-1.js |
| bindPress | 2055 | 26 | — | 0080-elements-1.js |
| openVarPop | 2084 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2098 | 1 | — | 0080-elements-1.js |
| symPage | 2102 | 23 | — | 0080-elements-1.js |
| symFields | 2126 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2143 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2191 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2214 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2215 | 12 | — | 0080-elements-1.js |
| foldKeys | 2234 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2250 | 35 | — | 0080-elements-1.js |
| setPage | 2285 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2298 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2311 | 9 | — | 0080-elements-1.js |
| progOn | 2331 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2332 | 4 | — | 0080-elements-1.js |
| progType | 2337 | 7 | — | 0080-elements-1.js |
| progInt | 2345 | 5 | — | 0080-elements-1.js |
| progParts | 2350 | 11 | — | 0080-elements-1.js |
| progBand | 2362 | 10 | progEl | 0080-elements-1.js |
| progSave | 2372 | 1 | — | 0080-elements-1.js |
| rpnClean | 2388 | 9 | — | 0080-elements-1.js |
| rpnItem | 2398 | 8 | — | 0080-elements-1.js |
| rpnLine | 2407 | 1 | — | 0080-elements-1.js |
| rpnFill | 2409 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2416 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2423 | 1 | — | 0080-elements-1.js |
| rpnSave | 2425 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2426 | 1 | — | 0080-elements-1.js |
| rpnKey | 2430 | 7 | — | 0080-elements-1.js |
| rpnArg | 2440 | 14 | — | 0080-elements-1.js |
| rpnWork | 2457 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2467 | 1 | — | 0080-elements-1.js |
| rpnTake | 2468 | 15 | — | 0080-elements-1.js |
| rpnOp | 2483 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2508 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2519 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2530 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2536 | 7 | — | 0080-elements-1.js |
| rpnShown | 2547 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2560 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2591 | 6 | — | 0080-elements-1.js |
| progRefresh | 2598 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2603 | 37 | — | 0080-elements-1.js |
| offerUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2654 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2672 | 8 | — | 0080-elements-1.js |
| tgt | 2684 | 1 | — | 0080-elements-1.js |
| targetChanged | 2685 | 1 | — | 0080-elements-1.js |
| boxSelected | 2687 | 1 | — | 0080-elements-1.js |
| insert | 2688 | 32 | — | 0080-elements-1.js |
| naturalKey | 2725 | 17 | — | 0080-elements-1.js |
| naturalMove | 2744 | 11 | — | 0080-elements-1.js |
| mlOn | 2762 | 1 | — | 0080-elements-1.js |
| mlSetup | 2773 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2802 | 1 | — | 0080-elements-1.js |
| mlFromField | 2805 | 12 | — | 0080-elements-1.js |
| mlChanged | 2818 | 12 | — | 0080-elements-1.js |
| mlWords | 2831 | 5 | — | 0080-elements-1.js |
| mlTeX | 2841 | 15 | — | 0080-elements-1.js |
| mlInsert | 2857 | 11 | — | 0080-elements-1.js |
| mlAction | 2869 | 9 | — | 0080-elements-1.js |
| action | 2878 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2968 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3086 | 14 | — | 0080-elements-1.js |
| autosize | 3100 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3122 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3129 | 15 | — | 0080-elements-1.js |
| revealX | 3144 | 15 | — | 0080-elements-1.js |
| focusExpr | 3159 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3177 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3210 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3226 | 12 | — | 0090-elements-2.js |
| normalizeField | 3238 | 7 | — | 0090-elements-2.js |
| noteField | 3255 | 9 | — | 0090-elements-2.js |
| stepField | 3264 | 13 | — | 0090-elements-2.js |
| syncTyping | 3279 | 1 | — | 0090-elements-2.js |
| exprChanged | 3280 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3301 | 1 | — | 0090-elements-2.js |
| asRead | 3302 | 1 | — | 0090-elements-2.js |
| treeProblem | 3304 | 16 | — | 0090-elements-2.js |
| isOpen | 3321 | 1 | — | 0090-elements-2.js |
| updateMathView | 3325 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3355 | 8 | — | 0090-elements-2.js |
| mathMarks | 3366 | 9 | — | 0090-elements-2.js |
| naturalSource | 3378 | 8 | — | 0090-elements-2.js |
| revealAt | 3386 | 10 | — | 0090-elements-2.js |
| revealIn | 3397 | 5 | — | 0090-elements-2.js |
| inputNotes | 3434 | 74 | — | 0090-elements-2.js |
| withNotes | 3510 | 10 | — | 0090-elements-2.js |
| previewFor | 3522 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3549 | 9 | — | 0090-elements-2.js |
| previewRefs | 3561 | 9 | — | 0090-elements-2.js |
| runPreview | 3570 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3607 | 16 | — | 0090-elements-2.js |
| shownText | 3624 | 6 | — | 0090-elements-2.js |
| displayResult | 3630 | 6 | — | 0090-elements-2.js |
| copyResultText | 3638 | 5 | — | 0090-elements-2.js |
| latexOf | 3646 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3680 | 20 | — | 0090-elements-2.js |
| ungroupText | 3702 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3708 | 4 | — | 0090-elements-2.js |
| resultText | 3712 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3723 | 40 | — | 0090-elements-2.js |
| supText | 3776 | 1 | — | 0090-elements-2.js |
| topApprox | 3778 | 13 | — | 0090-elements-2.js |
| resultLines | 3792 | 7 | — | 0090-elements-2.js |
| hasUnits | 3800 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3806 | 7 | — | 0090-elements-2.js |
| numberNodes | 3816 | 41 | — | 0090-elements-2.js |
| plainInto | 3858 | 14 | — | 0090-elements-2.js |
| groupText | 3878 | 14 | — | 0090-elements-2.js |
| mathWords | 3896 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3960 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3991 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4028 | 7 | — | 0090-elements-2.js |
| showResult | 4035 | 20 | — | 0090-elements-2.js |
| showReply | 4055 | 1 | — | 0090-elements-2.js |
| fitLines | 4058 | 27 | — | 0090-elements-2.js |
| isMathWord | 4088 | 1 | — | 0090-elements-2.js |
| mathResult | 4091 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4232 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4233 | 6 | — | 0090-elements-2.js |
| localMessage | 4239 | 13 | — | 0090-elements-2.js |
| sayable | 4260 | 1 | — | 0090-elements-2.js |
| POLE | 4261 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4262 | 1 | — | 0090-elements-2.js |
| typedCall | 4264 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4268 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4279 | 1 | — | 0100-giac-1.js |
| casKind | 4283 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4288 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4298 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4299 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4308 | 7 | — | 0100-giac-1.js |
| casHint | 4316 | 13 | — | 0100-giac-1.js |
| casLoad | 4332 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4336 | 9 | — | 0100-giac-1.js |
| casFailText | 4347 | 1 | — | 0100-giac-1.js |
| casPlain | 4354 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4355 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4360 | 6 | — | 0100-giac-1.js |
| casSame | 4368 | 5 | — | 0100-giac-1.js |
| casNum | 4389 | 6 | — | 0100-giac-1.js |
| casClose | 4397 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4402 | 1 | — | 0100-giac-1.js |
| listOf | 4403 | 1 | — | 0100-giac-1.js |
| casCheck | 4404 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4511 | 5 | — | 0100-giac-1.js |
| casDefinite | 4521 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4573 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4603 | 21 | — | 0100-giac-1.js |
| topSplit | 4625 | 9 | — | 0100-giac-1.js |
| casAngled | 4640 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4646 | 12 | — | 0100-giac-1.js |
| casSigned | 4661 | 9 | — | 0100-giac-1.js |
| casTry | 4670 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4805 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4826 | 57 | — | 0100-giac-1.js |
| topArgs | 4884 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4903 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4904 | 44 | — | 0100-giac-1.js |
| exactAgain | 4959 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4970 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5007 | 15 | — | 0100-giac-1.js |
| quantityName | 5022 | 1 | — | 0100-giac-1.js |
| dimText | 5024 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5036 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5041 | 25 | — | 0100-giac-1.js |
| showPreview | 5074 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5086 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5087 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5088 | 36 | — | 0100-giac-1.js |
| inchHint | 5127 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5138 | 1 | — | 0100-giac-1.js |
| symbolNote | 5141 | 20 | — | 0100-giac-1.js |
| inchNote | 5161 | 11 | — | 0100-giac-1.js |
| cutMessage | 5173 | 6 | — | 0100-giac-1.js |
| commit | 5191 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5203 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5471 | 1 | — | 0100-giac-1.js |
| keptStale | 5472 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5474 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5478 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5485 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5529 | 19 | — | 0100-giac-1.js |
| releaseKept | 5550 | 31 | kept | 0100-giac-1.js |
| keptCut | 5587 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5635 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5659 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5669 | 16 | — | 0100-giac-1.js |
| definitionMade | 5685 | 30 | — | 0100-giac-1.js |
| setInput | 5715 | 9 | — | 0100-giac-1.js |
| hasAns | 5730 | 1 | — | 0110-giac-2.js |
| ansResolved | 5731 | 13 | — | 0110-giac-2.js |
| ansAgain | 5749 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5773 | 7 | — | 0110-giac-2.js |
| announce | 5805 | 7 | — | 0110-giac-2.js |
| formBoxes | 5838 | 1 | — | 0110-giac-2.js |
| cfRow | 5840 | 1 | — | 0110-giac-2.js |
| cfCol | 5841 | 1 | — | 0110-giac-2.js |
| cfOp | 5842 | 1 | — | 0110-giac-2.js |
| cfBig | 5843 | 1 | — | 0110-giac-2.js |
| cfT | 5844 | 1 | — | 0110-giac-2.js |
| cfLbl | 5845 | 1 | — | 0110-giac-2.js |
| textWidth | 5945 | 1 | — | 0110-giac-2.js |
| cfTeX | 5947 | 1 | — | 0110-giac-2.js |
| renderTeX | 5948 | 4 | — | 0110-giac-2.js |
| scanBox | 5956 | 11 | — | 0110-giac-2.js |
| boxText | 5968 | 5 | — | 0110-giac-2.js |
| isName | 5973 | 1 | — | 0110-giac-2.js |
| asUnknown | 5976 | 5 | — | 0110-giac-2.js |
| formUnknown | 5984 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5986 | 9 | — | 0110-giac-2.js |
| formVar | 5996 | 5 | — | 0110-giac-2.js |
| formValue | 6001 | 10 | — | 0110-giac-2.js |
| eqNames | 6012 | 4 | — | 0110-giac-2.js |
| countEq | 6016 | 1 | — | 0110-giac-2.js |
| formProblems | 6018 | 36 | — | 0110-giac-2.js |
| formMissing | 6055 | 9 | — | 0110-giac-2.js |
| openForm | 6065 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6188 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6250 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6274 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6324 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6328 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6363 | 7 | — | 0110-giac-2.js |
| showCellPos | 6370 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6375 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6403 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6413 | 1 | — | 0110-giac-2.js |
| buildEquations | 6414 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6448 | 2 | — | 0110-giac-2.js |
| removeEquation | 6450 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6461 | 6 | — | 0110-giac-2.js |
| eqSide | 6468 | 5 | — | 0110-giac-2.js |
| solveExpr | 6473 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6487 | 4 | — | 0110-giac-2.js |
| closeForm | 6491 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6503 | 4 | — | 0110-giac-2.js |
| focusBox | 6510 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6519 | 11 | — | 0110-giac-2.js |
| formEnter | 6533 | 17 | — | 0110-giac-2.js |
| formChanged | 6550 | 67 | — | 0110-giac-2.js |
| revealResult | 6621 | 14 | — | 0110-giac-2.js |
| formInsert | 6636 | 17 | — | 0110-giac-2.js |
| formCalculate | 6653 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6686 | 8 | — | 0110-giac-2.js |
| formRestore | 6694 | 8 | — | 0110-giac-2.js |
| formRemember | 6703 | 19 | — | 0110-giac-2.js |
| keepDraft | 6725 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6730 | 5 | — | 0110-giac-2.js |
| formStep | 6736 | 14 | — | 0110-giac-2.js |
| formClear | 6750 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6761 | 23 | — | 0110-giac-2.js |
| matrixCells | 6785 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6795 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6808 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6825 | 11 | — | 0110-giac-2.js |
| pasteValue | 6838 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6846 | 10 | — | 0110-giac-2.js |
| pastedValues | 6857 | 12 | — | 0110-giac-2.js |
| pasteText | 6871 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6877 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6944 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6953 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6982 | 27 | — | 0110-giac-2.js |
| parseBlock | 7009 | 17 | — | 0110-giac-2.js |
| formPaste | 7026 | 42 | — | 0110-giac-2.js |
| splitTop | 7070 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7081 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7124 | 8 | — | 0110-giac-2.js |
| hasX | 7138 | 1 | — | 0110-giac-2.js |
| r6 | 7139 | 1 | — | 0110-giac-2.js |
| eqVars | 7140 | 4 | — | 0110-giac-2.js |
| formGraphable | 7144 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7164 | 11 | — | 0110-giac-2.js |
| around | 7175 | 1 | — | 0110-giac-2.js |
| pairText | 7176 | 1 | — | 0110-giac-2.js |
| formGraph | 7177 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7261 | 11 | — | 0120-giac-3.js |
| plotSystem | 7273 | 15 | — | 0120-giac-3.js |
| matrixRows | 7299 | 15 | — | 0120-giac-3.js |
| graphRoute | 7314 | 32 | — | 0120-giac-3.js |
| graphOf | 7346 | 23 | — | 0120-giac-3.js |
| graphLabel | 7370 | 2 | — | 0120-giac-3.js |
| plottable | 7377 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7386 | 1 | — | 0120-giac-3.js |
| beforeClose | 7388 | 4 | — | 0120-giac-3.js |
| selectBox | 7394 | 17 | — | 0120-giac-3.js |
| firstPart | 7413 | 1 | — | 0120-giac-3.js |
| referenceParts | 7427 | 1 | — | 0120-giac-3.js |
| referenceText | 7428 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7429 | 1 | — | 0120-giac-3.js |
| lineRefs | 7431 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7432 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7454 | 16 | — | 0120-giac-3.js |
| rowValue | 7500 | 7 | — | 0120-giac-3.js |
| insertText | 7510 | 1 | — | 0120-giac-3.js |
| wrapValue | 7511 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7514 | 7 | — | 0120-giac-3.js |
| roundHowText | 7522 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7528 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7534 | 1 | — | 0120-giac-3.js |
| wideDec | 7538 | 1 | — | 0120-giac-3.js |
| withZeros | 7540 | 5 | — | 0120-giac-3.js |
| sureZeros | 7546 | 11 | — | 0120-giac-3.js |
| halfUlp | 7558 | 1 | — | 0120-giac-3.js |
| keptValue | 7566 | 7 | — | 0120-giac-3.js |
| applyUnc | 7575 | 1 | — | 0120-giac-3.js |
| settlePM | 7580 | 1 | — | 0120-giac-3.js |
| settleUnc | 7585 | 22 | — | 0120-giac-3.js |
| pmRight | 7624 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7625 | 1 | — | 0120-giac-3.js |
| lossKind | 7626 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7641 | 1 | — | 0120-giac-3.js |
| lossFound | 7644 | 17 | — | 0120-giac-3.js |
| settleLoss | 7663 | 31 | — | 0120-giac-3.js |
| lossPreview | 7696 | 6 | — | 0120-giac-3.js |
| decParts | 7704 | 1 | — | 0120-giac-3.js |
| sigDigits | 7706 | 1 | — | 0120-giac-3.js |
| roundSig | 7708 | 1 | — | 0120-giac-3.js |
| decAgree | 7710 | 1 | — | 0120-giac-3.js |
| curPrecision | 7712 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7716 | 1 | — | 0120-giac-3.js |
| ansBack | 7732 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7750 | 1 | — | 0120-giac-3.js |
| bigGet | 7756 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7759 | 1 | — | 0120-giac-3.js |
| bigTried | 7760 | 1 | — | 0120-giac-3.js |
| hpGet | 7761 | 1 | — | 0120-giac-3.js |
| selUnc | 7765 | 5 | — | 0120-giac-3.js |
| lineUsable | 7771 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7773 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7777 | 5 | — | 0120-giac-3.js |
| refApprox | 7783 | 12 | — | 0120-giac-3.js |
| refineRefs | 7799 | 31 | — | 0120-giac-3.js |
| askExact | 7836 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7844 | 10 | — | 0120-giac-3.js |
| knowSure | 7856 | 26 | — | 0120-giac-3.js |
| sureRefs | 7883 | 1 | — | 0120-giac-3.js |
| lineAgain | 7889 | 1 | — | 0120-giac-3.js |
| bigExact | 7890 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7932 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7944 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7950 | 4 | — | 0120-giac-3.js |
| insertResult | 7955 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7993 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8002 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8004 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8010 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8011 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8019 | 1 | — | 0120-giac-3.js |
| renderHistory | 8027 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8066 | 4 | — | 0120-giac-3.js |
| drawOlder | 8070 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8085 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8089 | 12 | — | 0120-giac-3.js |
| historyItem | 8102 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8165 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8191 | 16 | — | 0120-giac-3.js |
| oneItems | 8213 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8214 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8215 | 11 | — | 0120-giac-3.js |
| oneLines | 8226 | 14 | — | 0120-giac-3.js |
| edgeFade | 8242 | 6 | — | 0120-giac-3.js |
| fadeSel | 8252 | 1 | — | 0120-giac-3.js |
| fadesIn | 8253 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8266 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8275 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8301 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8352 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8353 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8361 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8395 | 92 | — | 0120-giac-3.js |
| functionOfX | 8490 | 8 | — | 0120-giac-3.js |
| outerParens | 8499 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8518 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8577 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8587 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8597 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8610 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8614 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8626 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8639 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8642 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8662 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8668 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8669 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8676 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8705 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8706 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8710 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8730 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8845 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8892 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9081 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9146 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9178 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9199 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10313 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10327 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10330 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10336 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10337 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10354 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10358 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10359 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10371 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10382 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10444 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10483 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10612 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10654 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10661 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10662 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10674 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10675 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10676 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10677 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10683 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10709 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10717 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10783 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10825 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10834 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10843 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10852 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10862 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10876 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10892 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10897 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10909 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10910 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10912 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10915 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10922 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10934 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10935 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10937 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10946 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10961 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10972 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10973 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10990 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11006 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11021 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11035 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11036 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11038 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11086 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11104 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11112 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11133 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11134 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11145 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11158 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11192 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11206 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11360 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11369 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11387 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11396 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11417 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11423 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11444 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11450 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11460 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11475 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11507 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11512 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11551 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11580 | 17 | — | 0150-a-line-of-the.js |
| panel | 11599 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11644 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11713 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11721 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11742 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11747 | 14 | — | 0160-examples.js |
| runStarter | 11761 | 6 | nextOpts | 0160-examples.js |
| useExample | 11911 | 5 | — | 0160-examples.js |
| openExamples | 11916 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11950 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11985 | 7 | — | 0170-catalogs.js |
| catName | 12029 | 1 | — | 0170-catalogs.js |
| openCatalog | 12148 | 73 | — | 0170-catalogs.js |
| catalogRow | 12221 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12255 | 11 | — | 0170-catalogs.js |
| useItem | 12266 | 5 | — | 0170-catalogs.js |
| unitText | 12308 | 5 | — | 0170-catalogs.js |
| loadSugData | 12313 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12320 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12348 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12364 | 15 | — | 0170-catalogs.js |
| unitsIn | 12381 | 14 | — | 0170-catalogs.js |
| unitNote | 12395 | 1 | — | 0170-catalogs.js |
| conversionChips | 12430 | 13 | — | 0170-catalogs.js |
| nameChips | 12445 | 40 | — | 0170-catalogs.js |
| unitCategory | 12486 | 4 | — | 0170-catalogs.js |
| showSuggest | 12490 | 11 | — | 0170-catalogs.js |
| applySuggest | 12502 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12523 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12565 | 62 | — | 0170-catalogs.js |
| argContext | 12632 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12650 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12686 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12714 | 1 | — | 0180-plot.js |
| topParts | 12716 | 12 | — | 0180-plot.js |
| topEquals | 12729 | 9 | — | 0180-plot.js |
| lineItems | 12741 | 28 | — | 0180-plot.js |
| equal2dKey | 12773 | 1 | — | 0180-plot.js |
| equal2dFor | 12774 | 9 | — | 0180-plot.js |
| plotItems | 12783 | 7 | — | 0180-plot.js |
| itemDefines | 12793 | 1 | — | 0180-plot.js |
| boxKind | 12807 | 1 | — | 0180-plot.js |
| tRange | 12809 | 1 | — | 0180-plot.js |
| sampleCurve | 12811 | 27 | — | 0180-plot.js |
| marchCells | 12840 | 48 | — | 0180-plot.js |
| gridAxis | 12888 | 1 | — | 0180-plot.js |
| computeImplicit | 12890 | 50 | — | 0180-plot.js |
| implicitWindow | 12941 | 8 | — | 0180-plot.js |
| shownExpr | 12952 | 1 | — | 0180-plot.js |
| setItems | 12953 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12993 | 1 | — | 0190-sliders.js |
| sliderLetters | 12995 | 10 | — | 0190-sliders.js |
| withSliders | 13006 | 7 | — | 0190-sliders.js |
| sliderOf | 13016 | 9 | — | 0190-sliders.js |
| sliderSet | 13025 | 5 | — | 0190-sliders.js |
| sliderValues | 13030 | 5 | — | 0190-sliders.js |
| sliderShown | 13035 | 1 | — | 0190-sliders.js |
| sliderBox | 13038 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13164 | 22 | — | 0190-sliders.js |
| sliderGif | 13188 | 39 | — | 0190-sliders.js |
| frameWithBand | 13228 | 12 | — | 0190-sliders.js |
| closedCurve | 13242 | 6 | — | 0190-sliders.js |
| selfCrossings | 13254 | 35 | — | 0190-sliders.js |
| crossesItself | 13289 | 38 | — | 0190-sliders.js |
| overlapShare | 13330 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13366 | 1 | — | 0190-sliders.js |
| curveValue | 13367 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13383 | 23 | — | 0190-sliders.js |
| computeCurves | 13406 | 12 | — | 0190-sliders.js |
| curvesBox | 13419 | 8 | — | 0190-sliders.js |
| drawCurves | 13427 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13447 | 10 | — | 0190-sliders.js |
| openPlot | 13457 | 204 | — | 0190-sliders.js |
| openPlotWith | 13669 | 30 | — | 0190-sliders.js |
| askEngine | 13705 | 4 | — | 0190-sliders.js |
| numValue | 13713 | 5 | — | 0190-sliders.js |
| exactText | 13719 | 4 | — | 0190-sliders.js |
| withoutC | 13726 | 8 | — | 0190-sliders.js |
| applyPending | 13735 | 45 | — | 0190-sliders.js |
| compute | 13780 | 98 | — | 0190-sliders.js |
| autoView | 13878 | 50 | — | 0190-sliders.js |
| ctlRoom | 13929 | 4 | — | 0190-sliders.js |
| withoutRoom | 13934 | 5 | — | 0190-sliders.js |
| gifRoom | 13940 | 5 | — | 0190-sliders.js |
| niceStep | 13945 | 6 | — | 0190-sliders.js |
| engineNum | 13952 | 3 | — | 0190-sliders.js |
| fmt | 13956 | 7 | — | 0190-sliders.js |
| gridValues | 13965 | 8 | — | 0190-sliders.js |
| viewOk | 13974 | 4 | — | 0190-sliders.js |
| draw | 13978 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14089 | 27 | — | 0190-sliders.js |
| shortValue | 14118 | 10 | — | 0190-sliders.js |
| zoom | 14128 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14159 | 134 | — | 0190-sliders.js |
| showPoint | 14293 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14319 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14367 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14368 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14373 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14389 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14393 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14394 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14409 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14438 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14448 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14469 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14532 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14543 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14554 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14565 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14590 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14605 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14626 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14640 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14659 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14679 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14692 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14721 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14726 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14749 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14768 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14791 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14797 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14805 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14824 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14855 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14867 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14880 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14882 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14887 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14893 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14894 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14896 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14904 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14922 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14949 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15017 | 62 | — | 0230-area.js |
| syncAreaBox | 15080 | 8 | — | 0230-area.js |
| setAreaOpen | 15090 | 11 | — | 0230-area.js |
| revToggled | 15103 | 11 | — | 0230-area.js |
| revFailed | 15122 | 6 | — | 0230-area.js |
| revLit | 15128 | 1 | — | 0230-area.js |
| revTo3d | 15129 | 25 | — | 0230-area.js |
| revHint | 15156 | 13 | — | 0230-area.js |
| revReady | 15171 | 7 | — | 0230-area.js |
| buildShapes | 15182 | 27 | — | 0230-area.js |
| buildShapes2d | 15209 | 1 | — | 0230-area.js |
| drawShape2d | 15212 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15223 | 23 | — | 0230-area.js |
| areaG | 15246 | 1 | — | 0230-area.js |
| areaTyped | 15250 | 1 | — | 0230-area.js |
| areaPairChanged | 15251 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15323 | 16 | — | 0230-area.js |
| findCrossings | 15343 | 34 | — | 0230-area.js |
| crossingsOver | 15380 | 12 | — | 0230-area.js |
| niceNumber | 15394 | 14 | — | 0230-area.js |
| short | 15408 | 1 | — | 0230-area.js |
| numberPart | 15410 | 4 | — | 0230-area.js |
| splitRoots | 15415 | 8 | — | 0230-area.js |
| computeArea | 15426 | 11 | — | 0230-area.js |
| areaKey | 15438 | 4 | — | 0230-area.js |
| showAreaMode | 15442 | 7 | — | 0230-area.js |
| setAreaMode | 15449 | 11 | — | 0230-area.js |
| revealArea | 15461 | 9 | — | 0230-area.js |
| computeAreaOnly | 15471 | 75 | — | 0230-area.js |
| seriesY | 15548 | 11 | — | 0230-area.js |
| drawArea | 15559 | 88 | — | 0230-area.js |
| fmtK | 15648 | 5 | — | 0230-area.js |
| revState | 15654 | 4 | — | 0230-area.js |
| revUndoable | 15658 | 12 | — | 0230-area.js |
| revRestore | 15670 | 7 | — | 0230-area.js |
| revOpen | 15678 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15697 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15700 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15705 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15717 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15720 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15734 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15768 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15775 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15783 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15803 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15813 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15817 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15872 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15874 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16012 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16039 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16120 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16264 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16296 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16309 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16325 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16326 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16328 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16340 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16353 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16360 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16364 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16375 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16581 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16598 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16764 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16782 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16785 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16809 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16829 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16836 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16861 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16874 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16940 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17054 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17089 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17102 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17132 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17154 | 1 | — | 0260-volume.js |
| shapeTo3d | 17156 | 7 | — | 0260-volume.js |
| buildVolume3d | 17163 | 143 | — | 0260-volume.js |
| volumeAuto | 17308 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17320 | 6 | — | 0260-volume.js |
| drawSphere | 17328 | 25 | — | 0260-volume.js |
| clearVolume | 17354 | 8 | — | 0260-volume.js |
| setVolumeShade | 17364 | 15 | — | 0260-volume.js |
| solidNow | 17387 | 7 | — | 0260-volume.js |
| showSolidValues | 17394 | 17 | — | 0260-volume.js |
| solidRefresh | 17412 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17417 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17424 | 30 | — | 0260-volume.js |
| volumeSetup | 17455 | 10 | — | 0260-volume.js |
| realRegion | 17475 | 10 | — | 0260-volume.js |
| findRealRegion | 17485 | 58 | — | 0260-volume.js |
| signChanges | 17544 | 9 | — | 0260-volume.js |
| polar | 17553 | 1 | — | 0260-volume.js |
| regionExpr | 17556 | 6 | — | 0260-volume.js |
| regionNumeric | 17564 | 10 | — | 0260-volume.js |
| regionDigits | 17575 | 1 | — | 0260-volume.js |
| regionExact | 17581 | 1 | — | 0260-volume.js |
| regionIntegral | 17584 | 9 | — | 0260-volume.js |
| aboutValue | 17594 | 1 | — | 0260-volume.js |
| computeVolume | 17597 | 32 | — | 0260-volume.js |
| encOffer | 17632 | 9 | — | 0260-volume.js |
| computeSurface | 17643 | 64 | — | 0260-volume.js |
| encD | 17730 | 1 | — | 0260-volume.js |
| encGrid | 17732 | 5 | — | 0260-volume.js |
| encParts | 17738 | 22 | — | 0260-volume.js |
| encEdge | 17762 | 14 | — | 0260-volume.js |
| nearSimples | 17777 | 12 | — | 0260-volume.js |
| nearSimple | 17789 | 1 | — | 0260-volume.js |
| shiftSq | 17791 | 1 | — | 0260-volume.js |
| encValues | 17793 | 1 | — | 0260-volume.js |
| encRound | 17795 | 39 | — | 0260-volume.js |
| encRect | 17836 | 33 | — | 0260-volume.js |
| encSum | 17871 | 28 | — | 0260-volume.js |
| encNumeric | 17901 | 6 | — | 0260-volume.js |
| encText | 17908 | 12 | — | 0260-volume.js |
| encExpr | 17922 | 13 | — | 0260-volume.js |
| encIntegral | 17937 | 20 | — | 0260-volume.js |
| encRegion | 17960 | 34 | — | 0260-volume.js |
| computeEnclosed | 17995 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18085 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18086 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18099 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18111 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18132 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18134 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18233 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18305 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18322 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18322 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18324 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18331 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18346 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18354 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18360 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18394 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18404 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18416 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18500 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18506 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18515 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18588 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18590 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18599 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18624 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18655 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18721 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18741 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18754 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18765 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18766 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18772 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18822 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18823 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18829 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18853 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18862 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18893 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18900 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18903 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18910 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18928 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18932 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18956 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18963 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18968 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18969 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19153 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19166 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19216 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19224 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19240 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19274 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19292 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19293 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19300 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19306 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19318 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19323 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19338 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19357 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19378 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19428 | 10 | — | 0290-3d-plot-1.js |
| labText | 19439 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19442 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19443 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19454 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19469 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19474 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19493 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19508 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19537 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19539 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19541 | 1 | — | 0290-3d-plot-1.js |
| digits | 19543 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19553 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19557 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19564 | 29 | — | 0290-3d-plot-1.js |
| digText | 19594 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19603 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19605 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19607 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19611 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19623 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19703 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19712 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19728 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19735 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19908 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19935 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19964 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19985 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19997 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20010 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20023 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20083 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20086 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20115 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20193 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20224 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20266 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20312 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20319 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20325 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20334 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20339 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20345 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20347 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20351 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20352 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20353 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20361 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20413 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20437 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20494 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20524 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20555 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20579 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20586 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20641 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20648 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20859 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20878 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20921 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20924 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20925 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20927 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20931 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20937 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21052 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21101 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21121 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21256 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21269 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21326 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21447 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21612 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21655 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21855 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21876 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21878 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21889 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21908 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21939 | 1 | — | 0310-3d-plot-3.js |
| pp | 21941 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21944 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21951 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21961 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21968 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22006 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22046 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22054 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22061 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22091 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22093 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22100 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22117 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22131 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22206 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22321 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22391 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22420 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22473 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22498 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22557 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22569 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22821 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22825 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23608 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23621 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23642 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23673 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23893 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23896 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23908 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23911 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23912 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23918 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23929 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23930 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23943 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23976 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23990 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24010 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24033 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24057 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24078 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24093 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24113 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24139 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24149 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24172 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24185 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24211 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24741 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24747 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24749 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24768 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24826 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24830 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24836 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24844 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24856 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25059 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25062 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25065 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25066 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25067 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25093 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25100 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25112 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25121 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25141 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25164 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25170 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25174 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25193 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25231 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25275 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25309 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25311 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25312 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25318 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25320 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25332 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25345 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25357 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25368 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25387 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25400 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25422 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25429 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25441 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25446 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25491 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25519 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25534 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25571 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25639 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25852 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25877 | 14 | — | 0380-user-definitions.js |
| noteNames | 25892 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25908 | 26 | — | 0380-user-definitions.js |
| renameDef | 25938 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25947 | 1 | — | 0380-user-definitions.js |
| openDefs | 25948 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26095 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26103 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26122 | 9 | — | 0390-exchange-rates.js |
| openRates | 26131 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26165 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26175 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26176 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26185 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26196 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26206 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26250 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26271 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26283 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26296 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26309 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26310 | 28 | — | 0400-history-search-selection.js |
| selKey | 26343 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26344 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26368 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26393 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26401 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26429 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26437 | 12 | — | 0400-history-search-selection.js |
| selMore | 26449 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26522 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26527 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26539 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26540 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26556 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26565 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26590 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26615 | 12 | — | 0410-memory-keys.js |
| showMemory | 26627 | 6 | — | 0410-memory-keys.js |
| memOp | 26639 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26656 | 3 | — | 0410-memory-keys.js |
| memAdd | 26659 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26710 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26727 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26737 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26743 | 5 | — | 0420-what-is-new.js |
| closeNews | 26750 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26751 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26796 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26819 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26820 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26823 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26834 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26836 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26865 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26875 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26880 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26889 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26939 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26941 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26957 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26966 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26975 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26993 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27015 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27033 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27042 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27059 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27062 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27068 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27077 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27087 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27098 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27122 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27143 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27144 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27158 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27170 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27185 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27289 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27296 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27324 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27330 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27339 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27346 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27355 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27360 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27365 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27366 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27367 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27376 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27381 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27392 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27399 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27423 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27426 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27443 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27474 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27481 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27484 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27487 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27491 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27502 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27521 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27740 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27758 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27760 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27768 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27771 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27780 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27787 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27794 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27822 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27823 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27827 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27839 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27853 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27915 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27948 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28037 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28050 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28083 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28146 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28148 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28184 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28217 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28230 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28244 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28305 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28315 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28325 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28428 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28503 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28553 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28626 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28666 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28671 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28677 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28735 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28744 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28768 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28771 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28772 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28818 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28837 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28843 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28849 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28895 | 1 | — | 0450-conversion.js |
| fuelFrom | 28896 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28899 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28918 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28920 | 5 | — | 0460-statistics-1.js |
| statNum | 28926 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28941 | 5 | — | 0460-statistics-1.js |
| statVal | 28950 | 4 | — | 0460-statistics-1.js |
| statPlain | 28962 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28973 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28985 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28997 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29010 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29017 | 4 | — | 0460-statistics-1.js |
| statMedian | 29027 | 1 | — | 0460-statistics-1.js |
| statSum | 29031 | 5 | — | 0460-statistics-1.js |
| statOne | 29037 | 17 | — | 0460-statistics-1.js |
| allSame | 29057 | 1 | — | 0460-statistics-1.js |
| statLine | 29060 | 17 | — | 0460-statistics-1.js |
| statR2 | 29079 | 10 | — | 0460-statistics-1.js |
| statModels | 29090 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29209 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29219 | 14 | — | 0460-statistics-1.js |
| slipKey | 29261 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29263 | 155 | — | 0460-statistics-1.js |
| importDecode | 29433 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29450 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29471 | 7 | — | 0460-statistics-1.js |
| importParse | 29479 | 33 | — | 0460-statistics-1.js |
| importFailText | 29512 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29523 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29538 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29613 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29637 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29643 | 2 | — | 0460-statistics-1.js |
| noteWord | 29647 | 1 | — | 0460-statistics-1.js |
| noteUses | 29649 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29663 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30339 | 9 | — | 0460-statistics-1.js |
| DISTS | 30349 | 7 | — | 0460-statistics-1.js |
| distCheck | 30358 | 7 | — | 0460-statistics-1.js |
| distPdf | 30366 | 14 | — | 0460-statistics-1.js |
| distMoments | 30401 | 7 | — | 0470-statistics-2.js |
| distRange | 30408 | 8 | — | 0470-statistics-2.js |
| distExpr | 30422 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30439 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30482 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30510 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30526 | 8 | — | 0470-statistics-2.js |
| tickNum | 30534 | 1 | — | 0470-statistics-2.js |
| binStep | 30538 | 10 | — | 0470-statistics-2.js |
| statPoly | 30549 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30570 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30572 | 1 | — | 0470-statistics-2.js |
| statsNow | 30578 | 1 | — | 0470-statistics-2.js |
| statsWith | 30585 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30597 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30620 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30634 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31372 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31757 | 1 | — | 0480-tools-1.js |
| toolMatches | 31758 | 6 | — | 0480-tools-1.js |
| toolTexts | 31769 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31782 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31791 | 4 | — | 0480-tools-1.js |
| toolMoment | 31800 | 1 | — | 0480-tools-1.js |
| toolCopy | 31801 | 1 | — | 0480-tools-1.js |
| toolKeep | 31802 | 1 | — | 0480-tools-1.js |
| toolMemo | 31804 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31805 | 1 | — | 0480-tools-1.js |
| itApi | 31806 | 8 | — | 0480-tools-1.js |
| loadCAD | 31815 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31821 | 4 | — | 0480-tools-1.js |
| cadApi | 31825 | 12 | — | 0480-tools-1.js |
| openCAD | 31837 | 4 | — | 0480-tools-1.js |
| pickCad | 31843 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31868 | 8 | — | 0480-tools-1.js |
| cadArrived | 31876 | 26 | — | 0480-tools-1.js |
| loadAR | 31903 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31906 | 4 | — | 0480-tools-1.js |
| arApi | 31912 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31919 | 3 | — | 0480-tools-1.js |
| loadTech | 31925 | 4 | — | 0480-tools-1.js |
| jsonOf | 31929 | 1 | — | 0480-tools-1.js |
| techApi | 31930 | 23 | — | 0480-tools-1.js |
| openTech | 31953 | 3 | — | 0480-tools-1.js |
| addToolLine | 31958 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31972 | 1 | — | 0480-tools-1.js |
| itKindOf | 31977 | 15 | — | 0480-tools-1.js |
| itWork | 31992 | 4 | — | 0480-tools-1.js |
| itPreview | 31997 | 8 | — | 0480-tools-1.js |
| itCommit | 32006 | 8 | — | 0480-tools-1.js |
| updateItBand | 32017 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32033 | 3 | — | 0480-tools-1.js |
| useTool | 32036 | 11 | — | 0480-tools-1.js |
| toolRow | 32047 | 5 | — | 0480-tools-1.js |
| openTools | 32052 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32118 | 2 | — | 0480-tools-1.js |
| PV | 32121 | 23 | — | 0480-tools-1.js |
| PHYS | 32146 | 144 | — | 0480-tools-1.js |
| sigDigits | 32291 | 8 | — | 0480-tools-1.js |
| sigRound | 32301 | 13 | — | 0480-tools-1.js |
| unitShow | 32315 | 1 | — | 0480-tools-1.js |
| supNum | 32316 | 1 | — | 0480-tools-1.js |
| unitDim | 32319 | 8 | — | 0480-tools-1.js |
| physValue | 32329 | 14 | — | 0480-tools-1.js |
| physParse | 32344 | 6 | — | 0480-tools-1.js |
| physSolve | 32351 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32392 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32593 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32594 | 1 | — | 0480-tools-1.js |
| prRng | 32597 | 5 | — | 0480-tools-1.js |
| prGcd | 32602 | 1 | — | 0480-tools-1.js |
| prQ | 32603 | 1 | — | 0480-tools-1.js |
| prQtext | 32604 | 1 | — | 0480-tools-1.js |
| prPoly | 32607 | 9 | — | 0480-tools-1.js |
| prMake | 32617 | 75 | — | 0480-tools-1.js |
| prSteps | 32693 | 1 | — | 0480-tools-1.js |
| prAsk | 32694 | 6 | — | 0480-tools-1.js |
| prAnswer | 32701 | 8 | — | 0480-tools-1.js |
| prParts | 32710 | 7 | — | 0480-tools-1.js |
| prJudge | 32718 | 23 | — | 0480-tools-1.js |
| prHint | 32742 | 11 | — | 0480-tools-1.js |
| prRedo | 32753 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32754 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32755 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32759 | 2 | — | 0480-tools-1.js |
| prIsIT | 32761 | 1 | — | 0480-tools-1.js |
| prSub | 32762 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32763 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32764 | 76 | — | 0480-tools-1.js |
| prAskIT | 32840 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32866 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32878 | 18 | — | 0480-tools-1.js |
| prHintIT | 32897 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32925 | 32 | — | 0480-tools-1.js |
| itGoName | 33073 | 6 | — | 0490-tools-2.js |
| itGo | 33079 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33084 | 23 | — | 0490-tools-2.js |
| openITIndex | 33107 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33121 | 13 | — | 0490-tools-2.js |
| prPrint | 33134 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33144 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33254 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33338 | 1 | — | 0490-tools-2.js |
| cardOf | 33347 | 1 | — | 0490-tools-2.js |
| levelName | 33348 | 1 | — | 0490-tools-2.js |
| openLearn | 33349 | 30 | — | 0490-tools-2.js |
| cardGraph | 33380 | 34 | — | 0490-tools-2.js |
| cardExample | 33418 | 18 | — | 0490-tools-2.js |
| cardSection | 33436 | 1 | — | 0490-tools-2.js |
| symLearned | 33453 | 1 | — | 0490-tools-2.js |
| symDictInto | 33454 | 26 | — | 0490-tools-2.js |
| symExample | 33484 | 7 | — | 0490-tools-2.js |
| symSlider | 33492 | 25 | — | 0490-tools-2.js |
| openSymCard | 33518 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33545 | 33 | — | 0490-tools-2.js |
| openCard | 33579 | 34 | — | 0490-tools-2.js |
| autoArgs | 33614 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33624 | 27 | — | 0490-tools-2.js |
| keyWhere | 33655 | 8 | — | 0490-tools-2.js |
| howShown | 33663 | 1 | — | 0490-tools-2.js |
| howGo | 33664 | 1 | — | 0490-tools-2.js |
| howRow | 33665 | 9 | — | 0490-tools-2.js |
| cardForLine | 33675 | 24 | — | 0490-tools-2.js |
| cardKeys | 33700 | 1 | — | 0490-tools-2.js |
| cardHow | 33705 | 7 | — | 0490-tools-2.js |
| lsE | 33713 | 1 | — | 0490-tools-2.js |
| lsS | 33714 | 1 | — | 0490-tools-2.js |
| lessonFill | 33725 | 10 | — | 0490-tools-2.js |
| prHow | 33736 | 1 | — | 0490-tools-2.js |
| unitSheet | 33739 | 10 | — | 0490-tools-2.js |
| newestLine | 33752 | 1 | — | 0490-tools-2.js |
| openToolId | 33753 | 1 | — | 0490-tools-2.js |
| open3dTry | 33754 | 7 | — | 0490-tools-2.js |
| needLine | 33761 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33762 | 36 | — | 0490-tools-2.js |
| openAppCard | 33798 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33817 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33822 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33830 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33842 | 8 | — | 0500-lists.js |
| openLists | 33850 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33860 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33926 | 2 | — | 0510-result-actions.js |
| copyActs | 33928 | 1 | — | 0510-result-actions.js |
| valueSheet | 33929 | 6 | — | 0510-result-actions.js |
| resultSheet | 33943 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33956 | 7 | — | 0510-result-actions.js |
| keepResult | 33970 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34143 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34348 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34385 | 11 | — | 0520-settings.js |
| fitBar | 34402 | 8 | — | 0520-settings.js |
| fitEntry | 34420 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34436 | 10 | — | 0520-settings.js |
| precisionSheet | 34447 | 14 | — | 0520-settings.js |
| cycle | 34461 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34487 | 5 | — | 0530-about.js |
| shareApp | 34493 | 6 | — | 0530-about.js |
| sendFeedback | 34501 | 9 | — | 0530-about.js |
| openAbout | 34510 | 51 | — | 0530-about.js |
| loadLicenses | 34562 | 10 | — | 0530-about.js |
| openLicenses | 34572 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34602 | 1 | — | 0540-pro.js |
| proPrompt | 34608 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34645 | 5 | — | 0540-pro.js |
| openTerms | 34653 | 1 | — | 0540-pro.js |
| cautionLine | 34659 | 4 | — | 0540-pro.js |
| joinSentences | 34664 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34669 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34681 | 1 | — | 0540-pro.js |
| PRO_LINE | 34683 | 24 | — | 0540-pro.js |
| PRO_INFO | 34708 | 32 | — | 0540-pro.js |
| proFeatures | 34744 | 7 | — | 0540-pro.js |
| proIco | 34774 | 6 | — | 0540-pro.js |
| freeFeatures | 34781 | 6 | — | 0540-pro.js |
| openPro | 34787 | 7 | — | 0540-pro.js |
| proStrip | 34798 | 18 | — | 0540-pro.js |
| fillPro | 34816 | 78 | — | 0540-pro.js |
| buyPro | 34894 | 4 | — | 0540-pro.js |
| restorePro | 34898 | 5 | — | 0540-pro.js |
| proChanged | 34904 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34920 | 30 | — | 0550-export.js |
| plainNumber | 34955 | 4 | — | 0550-export.js |
| clearHistImport | 34967 | 4 | histImport | 0550-export.js |
| importHistory | 34971 | 6 | histImport | 0550-export.js |
| csvContext | 34992 | 6 | — | 0550-export.js |
| readContext | 34998 | 13 | — | 0550-export.js |
| mapSnapshot | 35011 | 1 | — | 0550-export.js |
| fitFormOk | 35016 | 1 | — | 0550-export.js |
| histArith | 35022 | 28 | — | 0550-export.js |
| histValueOk | 35050 | 1 | — | 0550-export.js |
| histDec | 35058 | 1 | — | 0550-export.js |
| histKindCell | 35066 | 1 | — | 0550-export.js |
| histValueCell | 35073 | 1 | — | 0550-export.js |
| histSolFits | 35076 | 9 | — | 0550-export.js |
| histValueFits | 35088 | 21 | — | 0550-export.js |
| histToolFromFile | 35113 | 15 | — | 0550-export.js |
| histKeyExpr | 35129 | 1 | — | 0550-export.js |
| histFromComma | 35131 | 7 | — | 0550-export.js |
| histFromFile | 35142 | 6 | — | 0550-export.js |
| histExprFromFile | 35151 | 4 | — | 0550-export.js |
| histMinute | 35157 | 1 | — | 0550-export.js |
| histFileSame | 35170 | 23 | — | 0550-export.js |
| histAnswerKey | 35196 | 6 | — | 0550-export.js |
| histSameLine | 35205 | 2 | — | 0550-export.js |
| renumberRead | 35211 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35226 | 6 | — | 0550-export.js |
| parseHistoryFile | 35233 | 91 | — | 0550-export.js |
| histCsvKey | 35349 | 1 | — | 0550-export.js |
| readHistoryFile | 35358 | 85 | histPinned | 0550-export.js |
| historyFileText | 35447 | 1 | — | 0550-export.js |
| exportHistory | 35450 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35481 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35486 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35494 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35504 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35510 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35519 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35537 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35567 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35590 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35597 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35632 | 7 | — | 0570-back-pause.js |
| resetKeys | 35643 | 5 | — | 0570-back-pause.js |
| resetSheet | 35648 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35673 | 12 | — | 0570-back-pause.js |
| undoReady | 35687 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35691 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35693 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35696 | 7 | — | 0570-back-pause.js |
| resetAll | 35703 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35733 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35742 | 23 | — | 0570-back-pause.js |
| defsOf | 35765 | 1 | — | 0570-back-pause.js |
| namesGone | 35767 | 10 | — | 0570-back-pause.js |
| putBackLater | 35780 | 7 | — | 0570-back-pause.js |
| lostSheet | 35789 | 10 | — | 0570-back-pause.js |
| resetUndo | 35799 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35860 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35869 | 4 | — | 0570-back-pause.js |
| plainObj | 35873 | 1 | — | 0570-back-pause.js |
| keptInner | 35875 | 1 | — | 0570-back-pause.js |
| nameOk | 35877 | 1 | — | 0570-back-pause.js |
| textOk | 35878 | 1 | — | 0570-back-pause.js |
| defVarOk | 35879 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35880 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35883 | 2 | — | 0570-back-pause.js |
| backupValue | 35886 | 57 | — | 0570-back-pause.js |
| backupCheck | 35946 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35995 | 4 | — | 0570-back-pause.js |
| utf8Size | 36020 | 10 | — | 0570-back-pause.js |
| megabytes | 36030 | 1 | — | 0570-back-pause.js |
| groupedInt | 36031 | 1 | — | 0570-back-pause.js |
| backupOver | 36033 | 35 | — | 0570-back-pause.js |
| backupData | 36069 | 24 | — | 0570-back-pause.js |
| backupExport | 36093 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36130 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36144 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36162 | 13 | — | 0570-back-pause.js |
| backupArrived | 36176 | 7 | — | 0570-back-pause.js |
| backupSheet | 36184 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36214 | 1 | — | 0570-back-pause.js |
| defineEach | 36216 | 12 | — | 0570-back-pause.js |
| backupApply | 36228 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36279 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36280 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36313 | 3 | — | 0580-boot.js |
| activeSkin | 36316 | 1 | — | 0580-boot.js |
| skinFace | 36318 | 6 | — | 0580-boot.js |
| openSettingAt | 36325 | 8 | — | 0580-boot.js |
| openThemes | 36334 | 5 | — | 0580-boot.js |
| closeSkinTip | 36344 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36345 | 21 | skinTip | 0580-boot.js |
| tellBars | 36369 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36379 | 7 | — | 0580-boot.js |
| addKeyHint | 36387 | 4 | — | 0580-boot.js |
| syncKeyHints | 36391 | 6 | — | 0580-boot.js |
| fitKeyHints | 36399 | 13 | — | 0580-boot.js |
| applyTheme | 36413 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36444 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36468 | 20 | — | 0580-boot.js |
| chooseLanguage | 36491 | 5 | — | 0580-boot.js |
| langAutoLabel | 36497 | 5 | — | 0580-boot.js |
| langAutoNote | 36502 | 1 | — | 0580-boot.js |
| setLanguage | 36503 | 25 | — | 0580-boot.js |
| boot | 36552 | 28 | — | 0580-boot.js |
| startupMark | 36585 | 8 | — | 0580-boot.js |
| startEngine | 36593 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
