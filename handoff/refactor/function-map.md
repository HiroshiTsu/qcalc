# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,405、ページの関数の一番上の関数 1,673、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23357 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31296 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30327 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24749 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5354 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23101 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26187 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32052 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28195 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13897 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34860 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16824 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25401 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22186 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9201 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33104 | 187 | tools | 0480-tools-1.js |
| build3d | 19495 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21179 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20264 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17047 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21978 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11598 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29927 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26547 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 32853 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16567 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17610 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4827 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16319 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14599 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11766 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28429 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10940 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2551 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26728 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8319 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26856 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30200 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 53 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12717 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37033 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5318 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5318 | 3 | 2 | commit, commitWork |
| skinTip | 37098 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5318 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12151 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12717 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35737 | 1 | 2 | clearHistImport, importHistory |
| S | 855 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 34 | 1 | applyNumFmt |
| engineReady | 3486 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2359 | 6 | 1 | foldKeys |
| dualKeys | 2315 | 5 | 1 | applyDualKeys |
| histTouching | 1840 | 4 | 1 | histTouchEnd |
| rpnKeys | 2270 | 4 | 1 | buildKeypad |
| digitsSeen | 27633 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35250 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2686 | 2 | 1 | rpnPaint |
| previewTimer | 3486 | 2 | 1 | exprChanged |
| busyTimer | 5318 | 2 | 1 | commitWork |
| flashTimer | 5641 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 784 | 1 | — | 0040-settings.js |
| clampText | 785 | 1 | — | 0040-settings.js |
| textFactor | 786 | 1 | — | 0040-settings.js |
| textScale | 787 | 1 | — | 0040-settings.js |
| histScale | 788 | 1 | — | 0040-settings.js |
| wrapMode | 796 | 1 | — | 0040-settings.js |
| wrapChars | 797 | 1 | — | 0040-settings.js |
| applyWrap | 798 | 5 | — | 0040-settings.js |
| applyTextSize | 807 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 823 | 5 | refitT | 0040-settings.js |
| setTextFactor | 830 | 8 | — | 0040-settings.js |
| saveSettings | 888 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 908 | 4 | — | 0050-number-format.js |
| localeFormat | 915 | 11 | — | 0050-number-format.js |
| groupLike | 933 | 14 | — | 0050-number-format.js |
| applyNumFmt | 948 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 980 | 14 | — | 0050-number-format.js |
| isDigit | 994 | 1 | — | 0050-number-format.js |
| ungroupDots | 1000 | 5 | — | 0050-number-format.js |
| unApart | 1008 | 1 | — | 0050-number-format.js |
| toInternal | 1009 | 12 | — | 0050-number-format.js |
| basedPoint | 1022 | 1 | — | 0050-number-format.js |
| toDisplay | 1027 | 1 | — | 0050-number-format.js |
| answerDisplay | 1029 | 1 | — | 0050-number-format.js |
| withSigns | 1030 | 7 | — | 0050-number-format.js |
| displayed | 1037 | 8 | — | 0050-number-format.js |
| mathSource | 1062 | 13 | — | 0050-number-format.js |
| commaMath | 1076 | 17 | — | 0050-number-format.js |
| decSign | 1094 | 1 | — | 0050-number-format.js |
| digitSpaces | 1106 | 27 | — | 0050-number-format.js |
| groupedRun | 1136 | 11 | — | 0050-number-format.js |
| barsProblem | 1150 | 5 | — | 0050-number-format.js |
| formatProblem | 1156 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1204 | 8 | — | 0060-pro.js |
| proOffered | 1212 | 1 | — | 0060-pro.js |
| hasPro | 1213 | 1 | — | 0060-pro.js |
| proGate | 1284 | 6 | — | 0060-pro.js |
| maxPrecision | 1290 | 1 | — | 0060-pro.js |
| try3dLeft | 1300 | 4 | — | 0060-pro.js |
| can3d | 1304 | 1 | — | 0060-pro.js |
| may3d | 1306 | 1 | — | 0060-pro.js |
| open3dOk | 1308 | 6 | — | 0060-pro.js |
| startTry3d | 1314 | 6 | — | 0060-pro.js |
| endTry3d | 1321 | 7 | — | 0060-pro.js |
| showTry3d | 1328 | 1 | — | 0060-pro.js |
| trycadLeft | 1333 | 1 | — | 0060-pro.js |
| trycadMark | 1337 | 1 | — | 0060-pro.js |
| trycadWasOn | 1338 | 1 | — | 0060-pro.js |
| cadOk | 1339 | 12 | — | 0060-pro.js |
| endTrycad | 1351 | 6 | — | 0060-pro.js |
| left3d | 1359 | 6 | — | 0060-pro.js |
| reviewApi | 1389 | 4 | — | 0060-pro.js |
| reviewRec | 1393 | 1 | — | 0060-pro.js |
| installTime | 1401 | 6 | — | 0060-pro.js |
| reviewWhy | 1408 | 22 | — | 0060-pro.js |
| reviewMoment | 1431 | 6 | — | 0060-pro.js |
| askReview | 1437 | 6 | — | 0060-pro.js |
| reviewNote | 1443 | 1 | — | 0060-pro.js |
| noteUse | 1449 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1454 | 9 | — | 0060-pro.js |
| reviewDone | 1464 | 7 | — | 0060-pro.js |
| decimalsOnly | 1478 | 1 | — | 0060-pro.js |
| optsFor | 1479 | 4 | — | 0060-pro.js |
| addNotes | 1486 | 4 | — | 0060-pro.js |
| exactBeside | 1493 | 4 | — | 0060-pro.js |
| plainerForms | 1497 | 17 | — | 0060-pro.js |
| engineOpts | 1514 | 7 | — | 0060-pro.js |
| timeLimit | 1544 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1562 | 14 | — | 0070-history.js |
| histLineCheck | 1604 | 16 | — | 0070-history.js |
| validAnsNo | 1620 | 1 | — | 0070-history.js |
| histNoOf | 1638 | 1 | — | 0070-history.js |
| numberLines | 1641 | 6 | histNo | 0070-history.js |
| ansSkip | 1656 | 1 | — | 0070-history.js |
| setAnsNos | 1665 | 4 | ansNos | 0070-history.js |
| ansOf | 1671 | 13 | — | 0070-history.js |
| ansFollowHistory | 1686 | 9 | — | 0070-history.js |
| ansOfNow | 1696 | 7 | — | 0070-history.js |
| keepAsAns | 1705 | 15 | — | 0070-history.js |
| ansAgain | 1720 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1743 | 6 | — | 0070-history.js |
| ansNowAt | 1750 | 6 | — | 0070-history.js |
| toAsk | 1771 | 1 | — | 0070-history.js |
| askUses | 1772 | 16 | — | 0070-history.js |
| saveHistoryNow | 1789 | 1 | — | 0070-history.js |
| trimHistory | 1792 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1851 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1857 | 1 | — | 0080-elements-1.js |
| histUser | 1858 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1859 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1885 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1900 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1911 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1933 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1939 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1958 | 1 | — | 0080-elements-1.js |
| pinchApply | 1961 | 9 | — | 0080-elements-1.js |
| freezeLong | 1974 | 9 | — | 0080-elements-1.js |
| thawLong | 1983 | 1 | — | 0080-elements-1.js |
| bindPinch | 1984 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2094 | 1 | — | 0080-elements-1.js |
| makeKey | 2133 | 45 | — | 0080-elements-1.js |
| bindPress | 2181 | 25 | — | 0080-elements-1.js |
| openVarPop | 2209 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2221 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2227 | 1 | — | 0080-elements-1.js |
| symPage | 2231 | 23 | — | 0080-elements-1.js |
| symFields | 2255 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2271 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2317 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2340 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2341 | 12 | — | 0080-elements-1.js |
| foldKeys | 2360 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2376 | 35 | — | 0080-elements-1.js |
| setPage | 2411 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2424 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2437 | 9 | — | 0080-elements-1.js |
| progOn | 2457 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2458 | 4 | — | 0080-elements-1.js |
| progType | 2463 | 7 | — | 0080-elements-1.js |
| progInt | 2471 | 5 | — | 0080-elements-1.js |
| progParts | 2476 | 11 | — | 0080-elements-1.js |
| progBand | 2488 | 10 | progEl | 0080-elements-1.js |
| progSave | 2498 | 1 | — | 0080-elements-1.js |
| rpnClean | 2514 | 10 | — | 0080-elements-1.js |
| rpnItem | 2525 | 8 | — | 0080-elements-1.js |
| rpnLine | 2534 | 1 | — | 0080-elements-1.js |
| rpnFill | 2536 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2543 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2550 | 1 | — | 0080-elements-1.js |
| rpnSave | 2552 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2553 | 1 | — | 0080-elements-1.js |
| rpnKey | 2557 | 7 | — | 0080-elements-1.js |
| rpnArg | 2567 | 14 | — | 0080-elements-1.js |
| rpnWork | 2584 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2594 | 1 | — | 0080-elements-1.js |
| rpnTake | 2595 | 15 | — | 0080-elements-1.js |
| rpnOp | 2610 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2635 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2646 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2657 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2663 | 7 | — | 0080-elements-1.js |
| rpnShown | 2674 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2687 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2717 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2720 | 6 | — | 0080-elements-1.js |
| progRefresh | 2727 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2732 | 37 | — | 0080-elements-1.js |
| offerUndo | 2778 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2801 | 8 | — | 0080-elements-1.js |
| nfOpts | 2813 | 1 | — | 0080-elements-1.js |
| tgt | 2817 | 1 | — | 0080-elements-1.js |
| boxed | 2817 | 1 | — | 0080-elements-1.js |
| targetChanged | 2818 | 1 | — | 0080-elements-1.js |
| boxSelected | 2820 | 1 | — | 0080-elements-1.js |
| insert | 2821 | 32 | — | 0080-elements-1.js |
| naturalKey | 2858 | 17 | — | 0080-elements-1.js |
| naturalMove | 2877 | 11 | — | 0080-elements-1.js |
| mlOn | 2896 | 1 | — | 0080-elements-1.js |
| mlSetup | 2907 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2938 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2940 | 1 | — | 0080-elements-1.js |
| mlFromField | 2944 | 22 | — | 0080-elements-1.js |
| mlPlain | 2966 | 5 | — | 0080-elements-1.js |
| mlChanged | 2973 | 11 | — | 0080-elements-1.js |
| mlText | 2984 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2985 | 2 | — | 0080-elements-1.js |
| mlWords | 2988 | 5 | — | 0080-elements-1.js |
| mlInsert | 2994 | 10 | — | 0080-elements-1.js |
| mlAction | 3005 | 8 | — | 0080-elements-1.js |
| action | 3013 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3106 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3225 | 14 | — | 0080-elements-1.js |
| autosize | 3239 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3261 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3268 | 15 | — | 0080-elements-1.js |
| revealX | 3283 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3306 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3348 | 1 | — | 0086-key-modes.js |
| kmParen | 3350 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3356 | 5 | — | 0086-key-modes.js |
| kmBuild | 3361 | 11 | — | 0086-key-modes.js |
| kmTitle | 3372 | 1 | — | 0086-key-modes.js |
| kmChoose | 3373 | 5 | — | 0086-key-modes.js |
| kmSet | 3378 | 4 | — | 0086-key-modes.js |
| kmSync | 3383 | 22 | — | 0086-key-modes.js |
| kmLeave | 3406 | 1 | — | 0086-key-modes.js |
| focusExpr | 3407 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3420 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3439 | 9 | — | 0090-elements-2.js |
| givenExpr | 3455 | 21 | — | 0090-elements-2.js |
| normalizeField | 3476 | 7 | — | 0090-elements-2.js |
| noteField | 3493 | 9 | — | 0090-elements-2.js |
| stepField | 3502 | 13 | — | 0090-elements-2.js |
| syncTyping | 3517 | 1 | — | 0090-elements-2.js |
| exprChanged | 3518 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3539 | 1 | — | 0090-elements-2.js |
| asRead | 3540 | 1 | — | 0090-elements-2.js |
| treeProblem | 3542 | 17 | — | 0090-elements-2.js |
| isOpen | 3560 | 1 | — | 0090-elements-2.js |
| updateMathView | 3565 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3595 | 9 | — | 0090-elements-2.js |
| mathMarks | 3607 | 9 | — | 0090-elements-2.js |
| naturalSource | 3619 | 8 | — | 0090-elements-2.js |
| revealAt | 3627 | 10 | — | 0090-elements-2.js |
| revealIn | 3638 | 5 | — | 0090-elements-2.js |
| inputNotes | 3675 | 75 | — | 0090-elements-2.js |
| withNotes | 3752 | 10 | — | 0090-elements-2.js |
| previewFor | 3764 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3789 | 9 | — | 0090-elements-2.js |
| previewRefs | 3801 | 9 | — | 0090-elements-2.js |
| runPreview | 3810 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3847 | 16 | — | 0090-elements-2.js |
| shownText | 3864 | 6 | — | 0090-elements-2.js |
| displayResult | 3870 | 6 | — | 0090-elements-2.js |
| copyResultText | 3878 | 5 | — | 0090-elements-2.js |
| latexOf | 3886 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3920 | 20 | — | 0090-elements-2.js |
| ungroupText | 3942 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3948 | 4 | — | 0090-elements-2.js |
| resultText | 3952 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3963 | 40 | — | 0090-elements-2.js |
| supText | 4016 | 1 | — | 0090-elements-2.js |
| topApprox | 4018 | 13 | — | 0090-elements-2.js |
| resultLines | 4032 | 7 | — | 0090-elements-2.js |
| hasUnits | 4040 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4046 | 7 | — | 0090-elements-2.js |
| numberNodes | 4056 | 41 | — | 0090-elements-2.js |
| plainInto | 4098 | 14 | — | 0090-elements-2.js |
| groupText | 4118 | 14 | — | 0090-elements-2.js |
| mathWords | 4136 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4200 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4231 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4268 | 7 | — | 0090-elements-2.js |
| showResult | 4275 | 20 | — | 0090-elements-2.js |
| showReply | 4295 | 1 | — | 0090-elements-2.js |
| fitLines | 4298 | 33 | — | 0090-elements-2.js |
| isMathWord | 4334 | 1 | — | 0090-elements-2.js |
| mathResult | 4337 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4548 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4549 | 6 | — | 0090-elements-2.js |
| kindText | 4587 | 7 | — | 0090-elements-2.js |
| localMessage | 4596 | 15 | — | 0090-elements-2.js |
| sayable | 4619 | 1 | — | 0090-elements-2.js |
| POLE | 4620 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4621 | 1 | — | 0090-elements-2.js |
| typedCall | 4623 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4627 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4638 | 1 | — | 0100-giac-1.js |
| casKind | 4642 | 4 | — | 0100-giac-1.js |
| lateReply | 4646 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4648 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4659 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4660 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4670 | 7 | — | 0100-giac-1.js |
| casHint | 4678 | 13 | — | 0100-giac-1.js |
| casLoad | 4694 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4698 | 9 | — | 0100-giac-1.js |
| casFailText | 4709 | 1 | — | 0100-giac-1.js |
| casPlain | 4716 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4717 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4722 | 6 | — | 0100-giac-1.js |
| casChecks | 4731 | 1 | — | 0100-giac-1.js |
| casSame | 4732 | 1 | — | 0100-giac-1.js |
| casClose | 4732 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4733 | 1 | — | 0100-giac-1.js |
| casCheck | 4733 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4740 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4770 | 21 | — | 0100-giac-1.js |
| casAngled | 4796 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4802 | 12 | — | 0100-giac-1.js |
| casSigned | 4817 | 9 | — | 0100-giac-1.js |
| casTry | 4827 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4973 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4996 | 64 | — | 0100-giac-1.js |
| whyNone | 5061 | 6 | — | 0100-giac-1.js |
| topArgs | 5068 | 10 | — | 0100-giac-1.js |
| orderNote | 5080 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5083 | 1 | — | 0100-giac-1.js |
| engineForm | 5084 | 1 | — | 0100-giac-1.js |
| exactAgain | 5095 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5106 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5144 | 15 | — | 0100-giac-1.js |
| quantityName | 5159 | 1 | — | 0100-giac-1.js |
| dimText | 5161 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5173 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5178 | 25 | — | 0100-giac-1.js |
| showPreview | 5211 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5223 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5224 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5225 | 36 | — | 0100-giac-1.js |
| inchHint | 5264 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5275 | 1 | — | 0100-giac-1.js |
| symbolNote | 5278 | 21 | — | 0100-giac-1.js |
| inchNote | 5299 | 11 | — | 0100-giac-1.js |
| cutMessage | 5311 | 6 | — | 0100-giac-1.js |
| commit | 5335 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5351 | 3 | — | 0100-giac-1.js |
| commitWork | 5354 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5635 | 1 | — | 0100-giac-1.js |
| keptStale | 5636 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5638 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5642 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5651 | 12 | — | 0100-giac-1.js |
| keepLine | 5663 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5704 | 20 | — | 0100-giac-1.js |
| releaseKept | 5726 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5758 | 1 | — | 0100-giac-1.js |
| keptCut | 5765 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5816 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5841 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5851 | 16 | — | 0100-giac-1.js |
| definitionMade | 5867 | 25 | — | 0100-giac-1.js |
| setInput | 5892 | 12 | — | 0100-giac-1.js |
| hasAns | 5910 | 1 | — | 0110-giac-2.js |
| ansResolved | 5911 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5932 | 7 | — | 0110-giac-2.js |
| announce | 5964 | 7 | — | 0110-giac-2.js |
| formBoxes | 5997 | 1 | — | 0110-giac-2.js |
| cfRow | 5999 | 1 | — | 0110-giac-2.js |
| cfCol | 6000 | 1 | — | 0110-giac-2.js |
| cfOp | 6001 | 1 | — | 0110-giac-2.js |
| cfBig | 6002 | 1 | — | 0110-giac-2.js |
| cfT | 6003 | 1 | — | 0110-giac-2.js |
| cfLbl | 6004 | 1 | — | 0110-giac-2.js |
| textWidth | 6104 | 1 | — | 0110-giac-2.js |
| cfTeX | 6106 | 1 | — | 0110-giac-2.js |
| renderTeX | 6107 | 4 | — | 0110-giac-2.js |
| scanBox | 6115 | 11 | — | 0110-giac-2.js |
| boxText | 6127 | 5 | — | 0110-giac-2.js |
| asUnknown | 6135 | 5 | — | 0110-giac-2.js |
| formUnknown | 6143 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6145 | 9 | — | 0110-giac-2.js |
| formVar | 6155 | 5 | — | 0110-giac-2.js |
| formValue | 6160 | 10 | — | 0110-giac-2.js |
| eqNames | 6171 | 4 | — | 0110-giac-2.js |
| countEq | 6175 | 1 | — | 0110-giac-2.js |
| formProblems | 6177 | 36 | — | 0110-giac-2.js |
| formMissing | 6214 | 9 | — | 0110-giac-2.js |
| openForm | 6224 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6347 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6409 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6433 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6483 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6487 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6522 | 7 | — | 0110-giac-2.js |
| showCellPos | 6529 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6534 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6563 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6573 | 1 | — | 0110-giac-2.js |
| buildEquations | 6574 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6608 | 2 | — | 0110-giac-2.js |
| removeEquation | 6610 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6621 | 6 | — | 0110-giac-2.js |
| eqSide | 6628 | 5 | — | 0110-giac-2.js |
| solveExpr | 6633 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6647 | 4 | — | 0110-giac-2.js |
| closeForm | 6651 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6663 | 4 | — | 0110-giac-2.js |
| focusBox | 6670 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6679 | 11 | — | 0110-giac-2.js |
| formEnter | 6693 | 17 | — | 0110-giac-2.js |
| formChanged | 6710 | 68 | — | 0110-giac-2.js |
| revealResult | 6782 | 14 | — | 0110-giac-2.js |
| formInsert | 6797 | 17 | — | 0110-giac-2.js |
| formCalculate | 6814 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6847 | 8 | — | 0110-giac-2.js |
| formRestore | 6855 | 8 | — | 0110-giac-2.js |
| formRemember | 6864 | 19 | — | 0110-giac-2.js |
| keepDraft | 6886 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6891 | 5 | — | 0110-giac-2.js |
| formStep | 6897 | 14 | — | 0110-giac-2.js |
| formClear | 6911 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6922 | 23 | — | 0110-giac-2.js |
| matrixCells | 6946 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6956 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6969 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6986 | 11 | — | 0110-giac-2.js |
| pasteValue | 6999 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7007 | 10 | — | 0110-giac-2.js |
| pastedValues | 7018 | 12 | — | 0110-giac-2.js |
| pasteText | 7032 | 6 | — | 0110-giac-2.js |
| clipApi | 7041 | 1 | — | 0110-giac-2.js |
| clipShow | 7044 | 4 | — | 0110-giac-2.js |
| clipLook | 7048 | 8 | — | 0110-giac-2.js |
| clipPaste | 7056 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7069 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7136 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7145 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7174 | 27 | — | 0110-giac-2.js |
| parseBlock | 7201 | 17 | — | 0110-giac-2.js |
| formPaste | 7218 | 42 | — | 0110-giac-2.js |
| splitTop | 7262 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7273 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7316 | 9 | — | 0110-giac-2.js |
| hasX | 7331 | 1 | — | 0110-giac-2.js |
| r6 | 7332 | 1 | — | 0110-giac-2.js |
| eqVars | 7333 | 4 | — | 0110-giac-2.js |
| formGraphable | 7337 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7357 | 12 | — | 0110-giac-2.js |
| around | 7369 | 1 | — | 0110-giac-2.js |
| pairText | 7370 | 1 | — | 0110-giac-2.js |
| formGraph | 7371 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7455 | 11 | — | 0120-giac-3.js |
| plotSystem | 7467 | 15 | — | 0120-giac-3.js |
| matrixRows | 7493 | 15 | — | 0120-giac-3.js |
| graphRoute | 7508 | 39 | — | 0120-giac-3.js |
| graphOf | 7547 | 23 | — | 0120-giac-3.js |
| graphLabel | 7571 | 2 | — | 0120-giac-3.js |
| plottable | 7578 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7587 | 1 | — | 0120-giac-3.js |
| beforeClose | 7589 | 4 | — | 0120-giac-3.js |
| selectBox | 7595 | 17 | — | 0120-giac-3.js |
| firstPart | 7614 | 1 | — | 0120-giac-3.js |
| referenceParts | 7628 | 1 | — | 0120-giac-3.js |
| referenceText | 7629 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7630 | 1 | — | 0120-giac-3.js |
| lineRefs | 7632 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7633 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7660 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7681 | 22 | — | 0120-giac-3.js |
| putAns | 7707 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7718 | 1 | — | 0120-giac-3.js |
| isOwnName | 7729 | 1 | — | 0120-giac-3.js |
| ansApart | 7730 | 1 | — | 0120-giac-3.js |
| ansFixed | 7731 | 12 | — | 0120-giac-3.js |
| ansNot | 7743 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7757 | 1 | — | 0120-giac-3.js |
| hasConstant | 7788 | 4 | — | 0120-giac-3.js |
| rowValue | 7793 | 9 | — | 0120-giac-3.js |
| insertText | 7805 | 1 | — | 0120-giac-3.js |
| wrapValue | 7806 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7809 | 7 | — | 0120-giac-3.js |
| roundHowText | 7817 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7823 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7829 | 1 | — | 0120-giac-3.js |
| sureZeros | 7834 | 5 | — | 0120-giac-3.js |
| farFrom | 7840 | 8 | — | 0120-giac-3.js |
| halfUlp | 7849 | 1 | — | 0120-giac-3.js |
| keptValue | 7857 | 8 | — | 0120-giac-3.js |
| applyUnc | 7867 | 1 | — | 0120-giac-3.js |
| settlePM | 7872 | 1 | — | 0120-giac-3.js |
| settleUnc | 7877 | 23 | — | 0120-giac-3.js |
| pmRight | 7917 | 1 | — | 0120-giac-3.js |
| lossKind | 7918 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7933 | 1 | — | 0120-giac-3.js |
| lossFound | 7937 | 18 | — | 0120-giac-3.js |
| settleLoss | 7957 | 35 | — | 0120-giac-3.js |
| lossPreview | 7994 | 6 | — | 0120-giac-3.js |
| decParts | 8002 | 1 | — | 0120-giac-3.js |
| sigDigits | 8004 | 1 | — | 0120-giac-3.js |
| roundSig | 8006 | 1 | — | 0120-giac-3.js |
| decAgree | 8008 | 1 | — | 0120-giac-3.js |
| curPrecision | 8010 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8014 | 1 | — | 0120-giac-3.js |
| ansBack | 8030 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8048 | 1 | — | 0120-giac-3.js |
| bigGet | 8054 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8057 | 1 | — | 0120-giac-3.js |
| bigTried | 8058 | 1 | — | 0120-giac-3.js |
| hpGet | 8059 | 1 | — | 0120-giac-3.js |
| selUnc | 8063 | 5 | — | 0120-giac-3.js |
| lineUsable | 8069 | 1 | — | 0120-giac-3.js |
| refApprox | 8071 | 7 | — | 0120-giac-3.js |
| refineRefs | 8082 | 36 | — | 0120-giac-3.js |
| askExact | 8124 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8132 | 10 | — | 0120-giac-3.js |
| knowSure | 8144 | 26 | — | 0120-giac-3.js |
| sureRefs | 8171 | 6 | — | 0120-giac-3.js |
| lineAgain | 8182 | 1 | — | 0120-giac-3.js |
| ungrouped | 8183 | 1 | — | 0120-giac-3.js |
| bigExact | 8184 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8225 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8237 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8243 | 4 | — | 0120-giac-3.js |
| insertResult | 8248 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8286 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8295 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8297 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8303 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8304 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8312 | 1 | — | 0120-giac-3.js |
| renderHistory | 8320 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8359 | 4 | — | 0120-giac-3.js |
| drawOlder | 8363 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8378 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8382 | 12 | — | 0120-giac-3.js |
| historyItem | 8395 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8458 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8484 | 16 | — | 0120-giac-3.js |
| oneItems | 8506 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8507 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8508 | 11 | — | 0120-giac-3.js |
| oneLines | 8519 | 14 | — | 0120-giac-3.js |
| edgeFade | 8535 | 6 | — | 0120-giac-3.js |
| fadeSel | 8545 | 1 | — | 0120-giac-3.js |
| fadesIn | 8546 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8559 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8571 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8602 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8654 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8655 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8663 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8698 | 1 | — | 0120-giac-3.js |
| historyMenu | 8699 | 93 | — | 0120-giac-3.js |
| functionOfX | 8795 | 8 | — | 0120-giac-3.js |
| outerParens | 8804 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8823 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8882 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8892 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8902 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8915 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8919 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8931 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8933 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8946 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8949 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8969 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8975 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8976 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8983 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9013 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9014 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9018 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9036 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9154 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9201 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9392 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9454 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9489 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9510 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10624 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10638 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10641 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10647 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10648 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10665 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10669 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10670 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10682 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10692 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10754 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10794 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10924 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10966 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10973 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10974 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10986 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10987 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10988 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10989 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10995 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11021 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11031 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11046 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11112 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11154 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11163 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11172 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11181 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11191 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11205 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11221 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11226 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11238 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11239 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11241 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11244 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11250 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11263 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11264 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11266 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11273 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11291 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11302 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11307 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11321 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11337 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11344 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11352 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11353 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11402 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11404 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11448 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11466 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11474 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11495 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11496 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11509 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11525 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11559 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11573 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11580 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11581 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11593 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11598 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11758 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11768 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11786 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11795 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11816 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11822 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11843 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11849 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11859 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11874 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11906 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11911 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11950 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11980 | 4 | — | 0150-a-line-of-the.js |
| layers | 11984 | 17 | — | 0150-a-line-of-the.js |
| panel | 12003 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12048 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12123 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12131 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12152 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12157 | 14 | — | 0160-examples.js |
| runStarter | 12171 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12181 | 1 | — | 0160-examples.js |
| useExample | 12323 | 5 | — | 0160-examples.js |
| openExamples | 12328 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12362 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12402 | 7 | — | 0170-catalogs.js |
| catName | 12446 | 1 | — | 0170-catalogs.js |
| openCatalog | 12565 | 73 | — | 0170-catalogs.js |
| localName | 12643 | 6 | — | 0170-catalogs.js |
| catalogRow | 12649 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12690 | 11 | — | 0170-catalogs.js |
| useItem | 12701 | 5 | — | 0170-catalogs.js |
| unitText | 12743 | 5 | — | 0170-catalogs.js |
| loadSugData | 12748 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12755 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12783 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12799 | 15 | — | 0170-catalogs.js |
| unitsIn | 12816 | 14 | — | 0170-catalogs.js |
| unitNote | 12830 | 1 | — | 0170-catalogs.js |
| conversionChips | 12868 | 13 | — | 0170-catalogs.js |
| nameChips | 12883 | 40 | — | 0170-catalogs.js |
| unitCategory | 12924 | 4 | — | 0170-catalogs.js |
| showSuggest | 12928 | 11 | — | 0170-catalogs.js |
| applySuggest | 12940 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12961 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13003 | 62 | — | 0170-catalogs.js |
| argContext | 13071 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13090 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13126 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13154 | 1 | — | 0180-plot.js |
| topParts | 13156 | 12 | — | 0180-plot.js |
| topEquals | 13169 | 9 | — | 0180-plot.js |
| polarText | 13179 | 1 | — | 0180-plot.js |
| lineItems | 13181 | 28 | — | 0180-plot.js |
| equal2dKey | 13213 | 1 | — | 0180-plot.js |
| equal2dFor | 13214 | 9 | — | 0180-plot.js |
| plotItems | 13223 | 7 | — | 0180-plot.js |
| itemDefines | 13233 | 1 | — | 0180-plot.js |
| boxKind | 13248 | 1 | — | 0180-plot.js |
| tRange | 13250 | 1 | — | 0180-plot.js |
| sampleCurve | 13252 | 27 | — | 0180-plot.js |
| marchCells | 13281 | 48 | — | 0180-plot.js |
| gridAxis | 13329 | 1 | — | 0180-plot.js |
| computeImplicit | 13331 | 50 | — | 0180-plot.js |
| implicitWindow | 13382 | 8 | — | 0180-plot.js |
| shownExpr | 13393 | 1 | — | 0180-plot.js |
| setItems | 13394 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13434 | 1 | — | 0190-sliders.js |
| sliderLetters | 13436 | 10 | — | 0190-sliders.js |
| withSliders | 13447 | 4 | — | 0190-sliders.js |
| sliderOf | 13454 | 9 | — | 0190-sliders.js |
| sliderSet | 13463 | 5 | — | 0190-sliders.js |
| sliderValues | 13468 | 5 | — | 0190-sliders.js |
| sliderShown | 13473 | 1 | — | 0190-sliders.js |
| sliderBox | 13476 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13604 | 22 | — | 0190-sliders.js |
| sliderGif | 13628 | 39 | — | 0190-sliders.js |
| frameWithBand | 13668 | 12 | — | 0190-sliders.js |
| closedCurve | 13682 | 6 | — | 0190-sliders.js |
| selfCrossings | 13694 | 35 | — | 0190-sliders.js |
| crossesItself | 13729 | 38 | — | 0190-sliders.js |
| overlapShare | 13770 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13806 | 1 | — | 0190-sliders.js |
| curveValue | 13807 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13823 | 23 | — | 0190-sliders.js |
| computeCurves | 13846 | 12 | — | 0190-sliders.js |
| curvesBox | 13859 | 8 | — | 0190-sliders.js |
| drawCurves | 13867 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13887 | 10 | — | 0190-sliders.js |
| openPlot | 13897 | 211 | — | 0190-sliders.js |
| openPlotWith | 14116 | 30 | — | 0190-sliders.js |
| askEngine | 14151 | 4 | — | 0190-sliders.js |
| askNumber | 14160 | 4 | — | 0190-sliders.js |
| askText | 14166 | 1 | — | 0190-sliders.js |
| withoutC | 14170 | 8 | — | 0190-sliders.js |
| applyPending | 14179 | 45 | — | 0190-sliders.js |
| compute | 14224 | 98 | — | 0190-sliders.js |
| autoView | 14322 | 50 | — | 0190-sliders.js |
| ctlRoom | 14373 | 4 | — | 0190-sliders.js |
| withoutRoom | 14378 | 5 | — | 0190-sliders.js |
| gifRoom | 14384 | 5 | — | 0190-sliders.js |
| niceStep | 14389 | 6 | — | 0190-sliders.js |
| fmt | 14396 | 7 | — | 0190-sliders.js |
| gridValues | 14405 | 8 | — | 0190-sliders.js |
| viewOk | 14414 | 4 | — | 0190-sliders.js |
| draw | 14418 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14529 | 27 | — | 0190-sliders.js |
| shortValue | 14558 | 10 | — | 0190-sliders.js |
| zoom | 14568 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14599 | 134 | — | 0190-sliders.js |
| showPoint | 14733 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14759 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14807 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14808 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14813 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14829 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14833 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14834 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14849 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14878 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14888 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14909 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14968 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14972 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14983 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14994 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15004 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15030 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15046 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15067 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15074 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15081 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15100 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15120 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15133 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15162 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15167 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15190 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15210 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15233 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15239 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15246 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15265 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15296 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15308 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15321 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15323 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15328 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15334 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15335 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15337 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15338 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15345 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15356 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15384 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15452 | 62 | — | 0230-area.js |
| syncAreaBox | 15515 | 8 | — | 0230-area.js |
| setAreaOpen | 15525 | 11 | — | 0230-area.js |
| revToggled | 15538 | 11 | — | 0230-area.js |
| revFailed | 15557 | 6 | — | 0230-area.js |
| revLit | 15563 | 1 | — | 0230-area.js |
| revTo3d | 15564 | 25 | — | 0230-area.js |
| revHint | 15591 | 13 | — | 0230-area.js |
| revReady | 15606 | 7 | — | 0230-area.js |
| buildShapes | 15617 | 27 | — | 0230-area.js |
| buildShapes2d | 15644 | 1 | — | 0230-area.js |
| drawShape2d | 15647 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15659 | 23 | — | 0230-area.js |
| areaG | 15682 | 1 | — | 0230-area.js |
| areaTyped | 15686 | 1 | — | 0230-area.js |
| areaPairChanged | 15687 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15759 | 16 | — | 0230-area.js |
| findCrossings | 15779 | 35 | — | 0230-area.js |
| crossingsOver | 15817 | 12 | — | 0230-area.js |
| niceNumber | 15831 | 14 | — | 0230-area.js |
| short | 15845 | 1 | — | 0230-area.js |
| splitRoots | 15847 | 8 | — | 0230-area.js |
| computeArea | 15858 | 11 | — | 0230-area.js |
| areaNotDrawn | 15870 | 10 | — | 0230-area.js |
| areaKey | 15881 | 4 | — | 0230-area.js |
| showAreaMode | 15885 | 7 | — | 0230-area.js |
| setAreaMode | 15892 | 11 | — | 0230-area.js |
| revealArea | 15904 | 9 | — | 0230-area.js |
| computeAreaOnly | 15914 | 75 | — | 0230-area.js |
| seriesY | 15991 | 11 | — | 0230-area.js |
| drawArea | 16002 | 88 | — | 0230-area.js |
| fmtK | 16091 | 5 | — | 0230-area.js |
| revState | 16097 | 4 | — | 0230-area.js |
| revUndoable | 16101 | 12 | — | 0230-area.js |
| revRestore | 16113 | 7 | — | 0230-area.js |
| revOpen | 16121 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16140 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16141 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16143 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16148 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16160 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16163 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16178 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16212 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16219 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16227 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16248 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16258 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16262 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16317 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16319 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16457 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16484 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16567 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16713 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16745 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16758 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16774 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16775 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16777 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16789 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16802 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16809 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16813 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16824 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17030 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17047 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17212 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17230 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17233 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17257 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17277 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17284 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17309 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17322 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17388 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17501 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17536 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17549 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17579 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17601 | 1 | — | 0260-volume.js |
| shapeTo3d | 17603 | 7 | — | 0260-volume.js |
| buildVolume3d | 17610 | 143 | — | 0260-volume.js |
| volumeAuto | 17755 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17767 | 6 | — | 0260-volume.js |
| drawSphere | 17775 | 26 | — | 0260-volume.js |
| clearVolume | 17802 | 8 | — | 0260-volume.js |
| setVolumeShade | 17812 | 15 | — | 0260-volume.js |
| solidNow | 17835 | 7 | — | 0260-volume.js |
| showSolidValues | 17842 | 17 | — | 0260-volume.js |
| solidRefresh | 17860 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17865 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17872 | 30 | — | 0260-volume.js |
| volumeSetup | 17903 | 10 | — | 0260-volume.js |
| realRegion | 17923 | 10 | — | 0260-volume.js |
| findRealRegion | 17933 | 58 | — | 0260-volume.js |
| signChanges | 17992 | 9 | — | 0260-volume.js |
| polar | 18001 | 1 | — | 0260-volume.js |
| regionExpr | 18004 | 6 | — | 0260-volume.js |
| regionNumeric | 18012 | 10 | — | 0260-volume.js |
| regionDigits | 18023 | 1 | — | 0260-volume.js |
| regionExact | 18029 | 1 | — | 0260-volume.js |
| regionIntegral | 18032 | 9 | — | 0260-volume.js |
| aboutValue | 18042 | 1 | — | 0260-volume.js |
| computeVolume | 18045 | 32 | — | 0260-volume.js |
| encOffer | 18080 | 9 | — | 0260-volume.js |
| computeSurface | 18091 | 64 | — | 0260-volume.js |
| encD | 18178 | 1 | — | 0260-volume.js |
| encGrid | 18180 | 5 | — | 0260-volume.js |
| encParts | 18186 | 22 | — | 0260-volume.js |
| encEdge | 18210 | 14 | — | 0260-volume.js |
| nearSimples | 18225 | 12 | — | 0260-volume.js |
| nearSimple | 18237 | 1 | — | 0260-volume.js |
| shiftSq | 18239 | 1 | — | 0260-volume.js |
| encValues | 18241 | 1 | — | 0260-volume.js |
| encRound | 18243 | 39 | — | 0260-volume.js |
| encRect | 18284 | 33 | — | 0260-volume.js |
| encSum | 18319 | 28 | — | 0260-volume.js |
| encNumeric | 18349 | 6 | — | 0260-volume.js |
| encText | 18356 | 12 | — | 0260-volume.js |
| encExpr | 18370 | 13 | — | 0260-volume.js |
| encIntegral | 18385 | 20 | — | 0260-volume.js |
| encRegion | 18408 | 34 | — | 0260-volume.js |
| computeEnclosed | 18443 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18533 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18534 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18547 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18559 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18580 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18582 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18682 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18755 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18772 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18772 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18774 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18781 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18796 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18804 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18810 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18844 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18854 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18866 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18950 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18956 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18965 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19044 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19046 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19055 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19080 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19111 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19177 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19197 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19210 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19221 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19222 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19228 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19286 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19287 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19287 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19288 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19289 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19290 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19291 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19328 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19342 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19343 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19349 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19373 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19382 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19417 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19424 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19427 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19434 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19452 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19456 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19482 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19489 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19494 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19495 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19682 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19695 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19745 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19753 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19769 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19803 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19821 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19822 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19829 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19835 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19847 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19852 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19867 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19886 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19907 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19957 | 10 | — | 0290-3d-plot-1.js |
| labText | 19968 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19971 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19972 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19983 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19998 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20003 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20022 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20037 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20066 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20068 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20070 | 1 | — | 0290-3d-plot-1.js |
| digits | 20072 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20082 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20086 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20093 | 29 | — | 0290-3d-plot-1.js |
| digText | 20123 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20132 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20134 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20136 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20140 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20152 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20232 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20241 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20257 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20264 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20437 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20464 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20493 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20514 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20526 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20539 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20552 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20610 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20613 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20642 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20720 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20751 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20792 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20837 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20844 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20850 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20859 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20864 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20870 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20871 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20872 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20876 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20877 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20878 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20886 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20938 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20962 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21019 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21049 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21082 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21106 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21113 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21172 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21179 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21390 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21409 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21452 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21455 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21456 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21458 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21462 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21468 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21583 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21632 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21652 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21787 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21800 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21857 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21978 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22143 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22186 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22387 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22408 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22410 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22421 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22440 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22471 | 1 | — | 0310-3d-plot-3.js |
| pp | 22473 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22476 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22483 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22493 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22500 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22538 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22578 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22586 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22593 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22623 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22625 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22632 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22649 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22663 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22738 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22853 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22923 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22952 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23005 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23030 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23089 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23101 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23353 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23357 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24144 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24157 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24178 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24209 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24429 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24430 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24432 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24441 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24442 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24444 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24447 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24448 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24454 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24465 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24466 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24479 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24512 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24526 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24546 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24569 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24593 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24614 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24629 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24649 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24675 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24686 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24710 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24723 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24749 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25286 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25292 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25294 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25313 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25371 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25375 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25381 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25389 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25401 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25607 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25610 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25613 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25614 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25615 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25641 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25648 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25660 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25669 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25689 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25712 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25718 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25722 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25741 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25779 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25823 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25857 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25859 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25860 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25866 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25868 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25880 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25893 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25905 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25916 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25935 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25948 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25970 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25977 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25989 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25994 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26039 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26067 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26082 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26119 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26187 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26407 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26432 | 14 | — | 0380-user-definitions.js |
| noteNames | 26447 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26466 | 8 | — | 0380-user-definitions.js |
| noArgument | 26475 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26476 | 27 | — | 0380-user-definitions.js |
| renameDef | 26507 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26518 | 5 | — | 0380-user-definitions.js |
| defsNow | 26524 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26530 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26546 | 1 | — | 0380-user-definitions.js |
| openDefs | 26547 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26702 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26710 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26729 | 9 | — | 0390-exchange-rates.js |
| openRates | 26738 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26772 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26782 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26783 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26792 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26803 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26813 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26857 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26878 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26890 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26903 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26916 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26917 | 28 | — | 0400-history-search-selection.js |
| selKey | 26950 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26951 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26975 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27000 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27008 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27037 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27045 | 12 | — | 0400-history-search-selection.js |
| selMore | 27057 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27130 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27135 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27147 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27148 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27164 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27173 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27199 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27225 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27239 | 7 | — | 0410-memory-keys.js |
| showMemory | 27246 | 10 | — | 0410-memory-keys.js |
| memOp | 27262 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27280 | 3 | — | 0410-memory-keys.js |
| memAdd | 27285 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27353 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27362 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27367 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27384 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27394 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27400 | 5 | — | 0420-what-is-new.js |
| closeNews | 27407 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27408 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27464 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27487 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27488 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27491 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27502 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27504 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27533 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27543 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27548 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27557 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27607 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27609 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27625 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27634 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27643 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27661 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27683 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27701 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27710 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27727 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27730 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27736 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27745 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27766 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27790 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27811 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27812 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27826 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27832 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27838 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27853 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27957 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27964 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27992 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27998 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28007 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28014 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28021 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28023 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28029 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28034 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28039 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28040 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28041 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28050 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28055 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28066 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28073 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28097 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28100 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28117 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28148 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28155 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28158 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28161 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28165 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28176 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28195 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28414 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28432 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28434 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28442 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28445 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28454 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28461 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28468 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28496 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28497 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28501 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28513 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28527 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28589 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28622 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28710 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28723 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28756 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28820 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28822 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28860 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28869 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28870 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28883 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28891 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28909 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28913 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28972 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28982 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28992 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29090 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29164 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29213 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29287 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29327 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29333 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29391 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29398 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29400 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29420 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29421 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29422 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29424 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29427 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29428 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29474 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29489 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29493 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29499 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29505 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29551 | 1 | — | 0450-conversion.js |
| fuelFrom | 29552 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29555 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29574 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29576 | 5 | — | 0460-statistics-1.js |
| statNum | 29582 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29597 | 5 | — | 0460-statistics-1.js |
| statVal | 29606 | 4 | — | 0460-statistics-1.js |
| statPlain | 29618 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29629 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29641 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29653 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29666 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29673 | 4 | — | 0460-statistics-1.js |
| statMedian | 29683 | 1 | — | 0460-statistics-1.js |
| statSum | 29687 | 5 | — | 0460-statistics-1.js |
| statOne | 29693 | 17 | — | 0460-statistics-1.js |
| allSame | 29713 | 1 | — | 0460-statistics-1.js |
| statLine | 29716 | 17 | — | 0460-statistics-1.js |
| statR2 | 29735 | 10 | — | 0460-statistics-1.js |
| statModels | 29746 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29863 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29876 | 21 | — | 0460-statistics-1.js |
| slipKey | 29925 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29927 | 155 | — | 0460-statistics-1.js |
| importDecode | 30097 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30114 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30135 | 7 | — | 0460-statistics-1.js |
| importParse | 30143 | 33 | — | 0460-statistics-1.js |
| importFailText | 30176 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30187 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30202 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30277 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30301 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30307 | 2 | — | 0460-statistics-1.js |
| noteWord | 30311 | 1 | — | 0460-statistics-1.js |
| noteUses | 30313 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30327 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31001 | 9 | — | 0460-statistics-1.js |
| DISTS | 31011 | 7 | — | 0460-statistics-1.js |
| distCheck | 31020 | 7 | — | 0460-statistics-1.js |
| distPdf | 31028 | 14 | — | 0460-statistics-1.js |
| distMoments | 31063 | 7 | — | 0470-statistics-2.js |
| distRange | 31070 | 8 | — | 0470-statistics-2.js |
| distExpr | 31084 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31101 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31144 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31172 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31188 | 8 | — | 0470-statistics-2.js |
| tickNum | 31196 | 1 | — | 0470-statistics-2.js |
| binStep | 31200 | 10 | — | 0470-statistics-2.js |
| statPoly | 31211 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31232 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31234 | 1 | — | 0470-statistics-2.js |
| statsNow | 31240 | 1 | — | 0470-statistics-2.js |
| statsWith | 31247 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31259 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31282 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31296 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32038 | 5 | — | 0470-statistics-2.js |
| convertPane | 32045 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32052 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32476 | 1 | — | 0480-tools-1.js |
| toolMatches | 32477 | 6 | — | 0480-tools-1.js |
| toolTexts | 32488 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32501 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32510 | 4 | — | 0480-tools-1.js |
| toolMoment | 32519 | 1 | — | 0480-tools-1.js |
| toolCopy | 32520 | 1 | — | 0480-tools-1.js |
| toolKeep | 32521 | 1 | — | 0480-tools-1.js |
| toolMemo | 32523 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32524 | 1 | — | 0480-tools-1.js |
| itApi | 32525 | 8 | — | 0480-tools-1.js |
| loadCAD | 32534 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32540 | 4 | — | 0480-tools-1.js |
| cadApi | 32544 | 12 | — | 0480-tools-1.js |
| openCAD | 32556 | 4 | — | 0480-tools-1.js |
| pickCad | 32562 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32587 | 8 | — | 0480-tools-1.js |
| cadArrived | 32595 | 26 | — | 0480-tools-1.js |
| loadAR | 32622 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32625 | 4 | — | 0480-tools-1.js |
| arApi | 32631 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32638 | 3 | — | 0480-tools-1.js |
| loadTech | 32644 | 4 | — | 0480-tools-1.js |
| jsonOf | 32648 | 1 | — | 0480-tools-1.js |
| techApi | 32649 | 23 | — | 0480-tools-1.js |
| openTech | 32672 | 3 | — | 0480-tools-1.js |
| openToolLine | 32676 | 1 | — | 0480-tools-1.js |
| itKindOf | 32681 | 15 | — | 0480-tools-1.js |
| itWork | 32696 | 4 | — | 0480-tools-1.js |
| itPreview | 32701 | 8 | — | 0480-tools-1.js |
| itCommit | 32710 | 11 | — | 0480-tools-1.js |
| updateItBand | 32724 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32740 | 3 | — | 0480-tools-1.js |
| useTool | 32743 | 11 | — | 0480-tools-1.js |
| toolRow | 32754 | 5 | — | 0480-tools-1.js |
| openTools | 32759 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32825 | 2 | — | 0480-tools-1.js |
| PV | 32828 | 23 | — | 0480-tools-1.js |
| PHYS | 32853 | 144 | — | 0480-tools-1.js |
| sigDigits | 32998 | 8 | — | 0480-tools-1.js |
| sigRound | 33008 | 13 | — | 0480-tools-1.js |
| unitShow | 33022 | 1 | — | 0480-tools-1.js |
| supNum | 33023 | 1 | — | 0480-tools-1.js |
| unitDim | 33026 | 8 | — | 0480-tools-1.js |
| closedExpr | 33037 | 1 | — | 0480-tools-1.js |
| physValue | 33038 | 16 | — | 0480-tools-1.js |
| physParse | 33055 | 6 | — | 0480-tools-1.js |
| physSolve | 33062 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33104 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33299 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33300 | 1 | — | 0480-tools-1.js |
| prRng | 33303 | 5 | — | 0480-tools-1.js |
| prGcd | 33308 | 1 | — | 0480-tools-1.js |
| prQ | 33309 | 1 | — | 0480-tools-1.js |
| prQtext | 33310 | 1 | — | 0480-tools-1.js |
| prPoly | 33313 | 9 | — | 0480-tools-1.js |
| prMake | 33323 | 75 | — | 0480-tools-1.js |
| prSteps | 33399 | 1 | — | 0480-tools-1.js |
| prAsk | 33400 | 6 | — | 0480-tools-1.js |
| prAnswer | 33407 | 8 | — | 0480-tools-1.js |
| prParts | 33416 | 7 | — | 0480-tools-1.js |
| prJudge | 33424 | 23 | — | 0480-tools-1.js |
| prHint | 33448 | 11 | — | 0480-tools-1.js |
| prRedo | 33459 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33460 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33461 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33465 | 2 | — | 0480-tools-1.js |
| prIsIT | 33467 | 1 | — | 0480-tools-1.js |
| prSub | 33468 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33469 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33470 | 76 | — | 0480-tools-1.js |
| prAskIT | 33546 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33572 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33584 | 18 | — | 0480-tools-1.js |
| prHintIT | 33603 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33631 | 32 | — | 0480-tools-1.js |
| itGoName | 33779 | 6 | — | 0490-tools-2.js |
| itGo | 33785 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33790 | 23 | — | 0490-tools-2.js |
| openITIndex | 33813 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33827 | 13 | — | 0490-tools-2.js |
| prPrint | 33840 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33850 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33960 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34044 | 1 | — | 0490-tools-2.js |
| cardOf | 34053 | 1 | — | 0490-tools-2.js |
| levelName | 34054 | 1 | — | 0490-tools-2.js |
| openLearn | 34055 | 30 | — | 0490-tools-2.js |
| cardGraph | 34086 | 37 | — | 0490-tools-2.js |
| cardExample | 34127 | 18 | — | 0490-tools-2.js |
| cardSection | 34145 | 1 | — | 0490-tools-2.js |
| symLearned | 34162 | 1 | — | 0490-tools-2.js |
| symDictInto | 34163 | 26 | — | 0490-tools-2.js |
| symExample | 34193 | 7 | — | 0490-tools-2.js |
| symSlider | 34201 | 28 | — | 0490-tools-2.js |
| openSymCard | 34230 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34257 | 33 | — | 0490-tools-2.js |
| openCard | 34291 | 34 | — | 0490-tools-2.js |
| autoArgs | 34326 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34336 | 27 | — | 0490-tools-2.js |
| keyWhere | 34367 | 8 | — | 0490-tools-2.js |
| howShown | 34375 | 1 | — | 0490-tools-2.js |
| howGo | 34376 | 1 | — | 0490-tools-2.js |
| howRow | 34377 | 9 | — | 0490-tools-2.js |
| cardForLine | 34387 | 24 | — | 0490-tools-2.js |
| cardKeys | 34412 | 1 | — | 0490-tools-2.js |
| cardHow | 34417 | 7 | — | 0490-tools-2.js |
| lsE | 34425 | 1 | — | 0490-tools-2.js |
| lsS | 34426 | 1 | — | 0490-tools-2.js |
| ownText | 34428 | 1 | — | 0490-tools-2.js |
| lessonFill | 34439 | 10 | — | 0490-tools-2.js |
| prHow | 34451 | 1 | — | 0490-tools-2.js |
| unitSheet | 34454 | 10 | — | 0490-tools-2.js |
| newestLine | 34467 | 1 | — | 0490-tools-2.js |
| openToolId | 34468 | 1 | — | 0490-tools-2.js |
| open3dTry | 34469 | 7 | — | 0490-tools-2.js |
| needLine | 34476 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34477 | 36 | — | 0490-tools-2.js |
| openAppCard | 34513 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34532 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34537 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34545 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34557 | 8 | — | 0500-lists.js |
| openLists | 34565 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34575 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34642 | 2 | — | 0510-result-actions.js |
| copyActs | 34644 | 1 | — | 0510-result-actions.js |
| valueSheet | 34645 | 6 | — | 0510-result-actions.js |
| resultSheet | 34659 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34672 | 7 | — | 0510-result-actions.js |
| keepResult | 34686 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34860 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35068 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35110 | 1 | — | 0520-settings.js |
| updateChips | 35111 | 12 | — | 0520-settings.js |
| fitBar | 35131 | 6 | — | 0520-settings.js |
| fitEntry | 35151 | 15 | — | 0520-settings.js |
| fieldInSight | 35167 | 6 | — | 0520-settings.js |
| newScreen | 35177 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35187 | 10 | — | 0520-settings.js |
| precisionOther | 35198 | 6 | — | 0520-settings.js |
| cycle | 35204 | 7 | — | 0520-settings.js |
| quickNow | 35215 | 1 | — | 0520-settings.js |
| quickSheet | 35216 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35238 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35260 | 5 | — | 0530-about.js |
| shareApp | 35266 | 6 | — | 0530-about.js |
| sendFeedback | 35274 | 9 | — | 0530-about.js |
| openAbout | 35283 | 51 | — | 0530-about.js |
| loadLicenses | 35335 | 10 | — | 0530-about.js |
| openLicenses | 35345 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35375 | 1 | — | 0540-pro.js |
| proPrompt | 35381 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35418 | 5 | — | 0540-pro.js |
| openTerms | 35426 | 1 | — | 0540-pro.js |
| cautionLine | 35432 | 4 | — | 0540-pro.js |
| joinSentences | 35437 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35442 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35454 | 1 | — | 0540-pro.js |
| PRO_LINE | 35456 | 24 | — | 0540-pro.js |
| PRO_INFO | 35481 | 32 | — | 0540-pro.js |
| proFeatures | 35517 | 7 | — | 0540-pro.js |
| proIco | 35547 | 6 | — | 0540-pro.js |
| freeFeatures | 35554 | 6 | — | 0540-pro.js |
| openPro | 35560 | 7 | — | 0540-pro.js |
| proStrip | 35571 | 18 | — | 0540-pro.js |
| fillPro | 35589 | 78 | — | 0540-pro.js |
| buyPro | 35667 | 4 | — | 0540-pro.js |
| restorePro | 35671 | 5 | — | 0540-pro.js |
| proChanged | 35677 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35693 | 30 | — | 0550-export.js |
| plainNumber | 35728 | 4 | — | 0550-export.js |
| clearHistImport | 35740 | 4 | histImport | 0550-export.js |
| importHistory | 35744 | 6 | histImport | 0550-export.js |
| csvContext | 35765 | 6 | — | 0550-export.js |
| readContext | 35771 | 13 | — | 0550-export.js |
| mapSnapshot | 35784 | 1 | — | 0550-export.js |
| fitFormOk | 35789 | 1 | — | 0550-export.js |
| histArith | 35790 | 1 | — | 0550-export.js |
| histValueOk | 35791 | 1 | — | 0550-export.js |
| saysExact | 35794 | 1 | — | 0550-export.js |
| keptValueOk | 35795 | 1 | — | 0550-export.js |
| histDec | 35803 | 1 | — | 0550-export.js |
| histKindCell | 35811 | 1 | — | 0550-export.js |
| histValueCell | 35819 | 1 | — | 0550-export.js |
| histSolFits | 35822 | 9 | — | 0550-export.js |
| histValueFits | 35834 | 21 | — | 0550-export.js |
| histToolFromFile | 35859 | 15 | — | 0550-export.js |
| exprForm | 35878 | 1 | — | 0550-export.js |
| histKeyExpr | 35879 | 1 | — | 0550-export.js |
| histFromComma | 35881 | 7 | — | 0550-export.js |
| histFromFile | 35892 | 6 | — | 0550-export.js |
| histExprFromFile | 35901 | 4 | — | 0550-export.js |
| histMinute | 35907 | 1 | — | 0550-export.js |
| histFileSame | 35920 | 23 | — | 0550-export.js |
| histAnswerKey | 35946 | 6 | — | 0550-export.js |
| histSameLine | 35955 | 2 | — | 0550-export.js |
| renumberRead | 35961 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35976 | 6 | — | 0550-export.js |
| parseHistoryFile | 35983 | 94 | — | 0550-export.js |
| histCsvKey | 36102 | 1 | — | 0550-export.js |
| readHistoryFile | 36111 | 85 | histPinned | 0550-export.js |
| historyFileText | 36200 | 1 | — | 0550-export.js |
| exportHistory | 36203 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36234 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36239 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36247 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36257 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36263 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36272 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36290 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36320 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36343 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36350 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36386 | 7 | — | 0570-back-pause.js |
| resetKeys | 36397 | 5 | — | 0570-back-pause.js |
| resetSheet | 36402 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36427 | 12 | — | 0570-back-pause.js |
| undoReady | 36441 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36445 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36447 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36450 | 7 | — | 0570-back-pause.js |
| resetAll | 36457 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36487 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36496 | 23 | — | 0570-back-pause.js |
| defsOf | 36519 | 1 | — | 0570-back-pause.js |
| namesGone | 36521 | 10 | — | 0570-back-pause.js |
| putBackLater | 36534 | 7 | — | 0570-back-pause.js |
| lostSheet | 36543 | 10 | — | 0570-back-pause.js |
| resetUndo | 36553 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36614 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36623 | 4 | — | 0570-back-pause.js |
| plainObj | 36627 | 1 | — | 0570-back-pause.js |
| keptInner | 36629 | 1 | — | 0570-back-pause.js |
| nameOk | 36631 | 1 | — | 0570-back-pause.js |
| textOk | 36632 | 1 | — | 0570-back-pause.js |
| defVarOk | 36633 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36634 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36637 | 2 | — | 0570-back-pause.js |
| backupValue | 36640 | 57 | — | 0570-back-pause.js |
| backupCheck | 36700 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36749 | 4 | — | 0570-back-pause.js |
| utf8Size | 36774 | 10 | — | 0570-back-pause.js |
| megabytes | 36784 | 1 | — | 0570-back-pause.js |
| groupedInt | 36785 | 1 | — | 0570-back-pause.js |
| backupOver | 36787 | 35 | — | 0570-back-pause.js |
| backupData | 36823 | 24 | — | 0570-back-pause.js |
| backupExport | 36847 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36884 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36898 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36916 | 13 | — | 0570-back-pause.js |
| backupArrived | 36930 | 7 | — | 0570-back-pause.js |
| backupSheet | 36938 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36968 | 1 | — | 0570-back-pause.js |
| defineEach | 36970 | 13 | — | 0570-back-pause.js |
| backupApply | 36983 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37034 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37035 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37068 | 3 | — | 0580-boot.js |
| activeSkin | 37071 | 1 | — | 0580-boot.js |
| skinFace | 37073 | 6 | — | 0580-boot.js |
| openSettingAt | 37080 | 8 | — | 0580-boot.js |
| openThemes | 37089 | 5 | — | 0580-boot.js |
| closeSkinTip | 37099 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37100 | 21 | skinTip | 0580-boot.js |
| tellBars | 37124 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37134 | 7 | — | 0580-boot.js |
| addKeyHint | 37142 | 4 | — | 0580-boot.js |
| syncKeyHints | 37146 | 6 | — | 0580-boot.js |
| fitKeyHints | 37154 | 13 | — | 0580-boot.js |
| applyTheme | 37168 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37199 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37223 | 19 | — | 0580-boot.js |
| chooseLanguage | 37245 | 5 | — | 0580-boot.js |
| langAutoLabel | 37251 | 5 | — | 0580-boot.js |
| langAutoNote | 37256 | 1 | — | 0580-boot.js |
| setLanguage | 37257 | 25 | — | 0580-boot.js |
| boot | 37306 | 29 | — | 0580-boot.js |
| startupMark | 37340 | 8 | — | 0580-boot.js |
| startEngine | 37348 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
