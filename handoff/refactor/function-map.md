# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,393、ページの関数の一番上の関数 1,672、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23353 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31284 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30315 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24745 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5354 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23097 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26183 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32040 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28183 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13893 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34848 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16820 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25397 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22182 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9200 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33092 | 187 | tools | 0480-tools-1.js |
| build3d | 19491 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21175 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20260 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17043 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21974 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11597 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29915 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26536 | 153 | user definitions | 0380-user-definitions.js |
| PHYS | 32841 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16563 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17606 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4827 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16315 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14595 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11765 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28417 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10939 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2551 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26716 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8318 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26844 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30188 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 53 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12716 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37021 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5318 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5318 | 3 | 2 | commit, commitWork |
| skinTip | 37086 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5318 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12150 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12716 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35725 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27621 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35238 | 3 | 1 | startEngine |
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
| definitionMade | 5867 | 24 | — | 0100-giac-1.js |
| setInput | 5891 | 12 | — | 0100-giac-1.js |
| hasAns | 5909 | 1 | — | 0110-giac-2.js |
| ansResolved | 5910 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5931 | 7 | — | 0110-giac-2.js |
| announce | 5963 | 7 | — | 0110-giac-2.js |
| formBoxes | 5996 | 1 | — | 0110-giac-2.js |
| cfRow | 5998 | 1 | — | 0110-giac-2.js |
| cfCol | 5999 | 1 | — | 0110-giac-2.js |
| cfOp | 6000 | 1 | — | 0110-giac-2.js |
| cfBig | 6001 | 1 | — | 0110-giac-2.js |
| cfT | 6002 | 1 | — | 0110-giac-2.js |
| cfLbl | 6003 | 1 | — | 0110-giac-2.js |
| textWidth | 6103 | 1 | — | 0110-giac-2.js |
| cfTeX | 6105 | 1 | — | 0110-giac-2.js |
| renderTeX | 6106 | 4 | — | 0110-giac-2.js |
| scanBox | 6114 | 11 | — | 0110-giac-2.js |
| boxText | 6126 | 5 | — | 0110-giac-2.js |
| asUnknown | 6134 | 5 | — | 0110-giac-2.js |
| formUnknown | 6142 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6144 | 9 | — | 0110-giac-2.js |
| formVar | 6154 | 5 | — | 0110-giac-2.js |
| formValue | 6159 | 10 | — | 0110-giac-2.js |
| eqNames | 6170 | 4 | — | 0110-giac-2.js |
| countEq | 6174 | 1 | — | 0110-giac-2.js |
| formProblems | 6176 | 36 | — | 0110-giac-2.js |
| formMissing | 6213 | 9 | — | 0110-giac-2.js |
| openForm | 6223 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6346 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6408 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6432 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6482 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6486 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6521 | 7 | — | 0110-giac-2.js |
| showCellPos | 6528 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6533 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6562 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6572 | 1 | — | 0110-giac-2.js |
| buildEquations | 6573 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6607 | 2 | — | 0110-giac-2.js |
| removeEquation | 6609 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6620 | 6 | — | 0110-giac-2.js |
| eqSide | 6627 | 5 | — | 0110-giac-2.js |
| solveExpr | 6632 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6646 | 4 | — | 0110-giac-2.js |
| closeForm | 6650 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6662 | 4 | — | 0110-giac-2.js |
| focusBox | 6669 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6678 | 11 | — | 0110-giac-2.js |
| formEnter | 6692 | 17 | — | 0110-giac-2.js |
| formChanged | 6709 | 68 | — | 0110-giac-2.js |
| revealResult | 6781 | 14 | — | 0110-giac-2.js |
| formInsert | 6796 | 17 | — | 0110-giac-2.js |
| formCalculate | 6813 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6846 | 8 | — | 0110-giac-2.js |
| formRestore | 6854 | 8 | — | 0110-giac-2.js |
| formRemember | 6863 | 19 | — | 0110-giac-2.js |
| keepDraft | 6885 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6890 | 5 | — | 0110-giac-2.js |
| formStep | 6896 | 14 | — | 0110-giac-2.js |
| formClear | 6910 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6921 | 23 | — | 0110-giac-2.js |
| matrixCells | 6945 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6955 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6968 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6985 | 11 | — | 0110-giac-2.js |
| pasteValue | 6998 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7006 | 10 | — | 0110-giac-2.js |
| pastedValues | 7017 | 12 | — | 0110-giac-2.js |
| pasteText | 7031 | 6 | — | 0110-giac-2.js |
| clipApi | 7040 | 1 | — | 0110-giac-2.js |
| clipShow | 7043 | 4 | — | 0110-giac-2.js |
| clipLook | 7047 | 8 | — | 0110-giac-2.js |
| clipPaste | 7055 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7068 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7135 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7144 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7173 | 27 | — | 0110-giac-2.js |
| parseBlock | 7200 | 17 | — | 0110-giac-2.js |
| formPaste | 7217 | 42 | — | 0110-giac-2.js |
| splitTop | 7261 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7272 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7315 | 9 | — | 0110-giac-2.js |
| hasX | 7330 | 1 | — | 0110-giac-2.js |
| r6 | 7331 | 1 | — | 0110-giac-2.js |
| eqVars | 7332 | 4 | — | 0110-giac-2.js |
| formGraphable | 7336 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7356 | 12 | — | 0110-giac-2.js |
| around | 7368 | 1 | — | 0110-giac-2.js |
| pairText | 7369 | 1 | — | 0110-giac-2.js |
| formGraph | 7370 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7454 | 11 | — | 0120-giac-3.js |
| plotSystem | 7466 | 15 | — | 0120-giac-3.js |
| matrixRows | 7492 | 15 | — | 0120-giac-3.js |
| graphRoute | 7507 | 39 | — | 0120-giac-3.js |
| graphOf | 7546 | 23 | — | 0120-giac-3.js |
| graphLabel | 7570 | 2 | — | 0120-giac-3.js |
| plottable | 7577 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7586 | 1 | — | 0120-giac-3.js |
| beforeClose | 7588 | 4 | — | 0120-giac-3.js |
| selectBox | 7594 | 17 | — | 0120-giac-3.js |
| firstPart | 7613 | 1 | — | 0120-giac-3.js |
| referenceParts | 7627 | 1 | — | 0120-giac-3.js |
| referenceText | 7628 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7629 | 1 | — | 0120-giac-3.js |
| lineRefs | 7631 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7632 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7659 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7680 | 22 | — | 0120-giac-3.js |
| putAns | 7706 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7717 | 1 | — | 0120-giac-3.js |
| isOwnName | 7728 | 1 | — | 0120-giac-3.js |
| ansApart | 7729 | 1 | — | 0120-giac-3.js |
| ansFixed | 7730 | 12 | — | 0120-giac-3.js |
| ansNot | 7742 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7756 | 1 | — | 0120-giac-3.js |
| hasConstant | 7787 | 4 | — | 0120-giac-3.js |
| rowValue | 7792 | 9 | — | 0120-giac-3.js |
| insertText | 7804 | 1 | — | 0120-giac-3.js |
| wrapValue | 7805 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7808 | 7 | — | 0120-giac-3.js |
| roundHowText | 7816 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7822 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7828 | 1 | — | 0120-giac-3.js |
| sureZeros | 7833 | 5 | — | 0120-giac-3.js |
| farFrom | 7839 | 8 | — | 0120-giac-3.js |
| halfUlp | 7848 | 1 | — | 0120-giac-3.js |
| keptValue | 7856 | 8 | — | 0120-giac-3.js |
| applyUnc | 7866 | 1 | — | 0120-giac-3.js |
| settlePM | 7871 | 1 | — | 0120-giac-3.js |
| settleUnc | 7876 | 23 | — | 0120-giac-3.js |
| pmRight | 7916 | 1 | — | 0120-giac-3.js |
| lossKind | 7917 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7932 | 1 | — | 0120-giac-3.js |
| lossFound | 7936 | 18 | — | 0120-giac-3.js |
| settleLoss | 7956 | 35 | — | 0120-giac-3.js |
| lossPreview | 7993 | 6 | — | 0120-giac-3.js |
| decParts | 8001 | 1 | — | 0120-giac-3.js |
| sigDigits | 8003 | 1 | — | 0120-giac-3.js |
| roundSig | 8005 | 1 | — | 0120-giac-3.js |
| decAgree | 8007 | 1 | — | 0120-giac-3.js |
| curPrecision | 8009 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8013 | 1 | — | 0120-giac-3.js |
| ansBack | 8029 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8047 | 1 | — | 0120-giac-3.js |
| bigGet | 8053 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8056 | 1 | — | 0120-giac-3.js |
| bigTried | 8057 | 1 | — | 0120-giac-3.js |
| hpGet | 8058 | 1 | — | 0120-giac-3.js |
| selUnc | 8062 | 5 | — | 0120-giac-3.js |
| lineUsable | 8068 | 1 | — | 0120-giac-3.js |
| refApprox | 8070 | 7 | — | 0120-giac-3.js |
| refineRefs | 8081 | 36 | — | 0120-giac-3.js |
| askExact | 8123 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8131 | 10 | — | 0120-giac-3.js |
| knowSure | 8143 | 26 | — | 0120-giac-3.js |
| sureRefs | 8170 | 6 | — | 0120-giac-3.js |
| lineAgain | 8181 | 1 | — | 0120-giac-3.js |
| ungrouped | 8182 | 1 | — | 0120-giac-3.js |
| bigExact | 8183 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8224 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8236 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8242 | 4 | — | 0120-giac-3.js |
| insertResult | 8247 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8285 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8294 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8296 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8302 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8303 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8311 | 1 | — | 0120-giac-3.js |
| renderHistory | 8319 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8358 | 4 | — | 0120-giac-3.js |
| drawOlder | 8362 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8377 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8381 | 12 | — | 0120-giac-3.js |
| historyItem | 8394 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8457 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8483 | 16 | — | 0120-giac-3.js |
| oneItems | 8505 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8506 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8507 | 11 | — | 0120-giac-3.js |
| oneLines | 8518 | 14 | — | 0120-giac-3.js |
| edgeFade | 8534 | 6 | — | 0120-giac-3.js |
| fadeSel | 8544 | 1 | — | 0120-giac-3.js |
| fadesIn | 8545 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8558 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8570 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8601 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8653 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8654 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8662 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8697 | 1 | — | 0120-giac-3.js |
| historyMenu | 8698 | 93 | — | 0120-giac-3.js |
| functionOfX | 8794 | 8 | — | 0120-giac-3.js |
| outerParens | 8803 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8822 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8881 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8891 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8901 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8914 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8918 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8930 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8932 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8945 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8948 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8968 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8974 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8975 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8982 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9012 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9013 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9017 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9035 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9153 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9200 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9391 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9453 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9488 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9509 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10623 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10637 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10640 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10646 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10647 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10664 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10668 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10669 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10681 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10691 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10753 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10793 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10923 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10965 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10972 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10973 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10985 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10986 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10987 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10988 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10994 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11020 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11030 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11045 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11111 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11153 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11162 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11171 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11180 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11190 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11204 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11220 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11225 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11237 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11238 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11240 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11243 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11249 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11262 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11263 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11265 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11272 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11290 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11301 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11306 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11320 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11336 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11343 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11351 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11352 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11401 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11403 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11447 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11465 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11473 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11494 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11495 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11508 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11524 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11558 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11572 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11579 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11580 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11592 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11597 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11757 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11767 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11785 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11794 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11815 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11821 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11842 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11848 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11858 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11873 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11905 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11910 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11949 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11979 | 4 | — | 0150-a-line-of-the.js |
| layers | 11983 | 17 | — | 0150-a-line-of-the.js |
| panel | 12002 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12047 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12122 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12130 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12151 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12156 | 14 | — | 0160-examples.js |
| runStarter | 12170 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12180 | 1 | — | 0160-examples.js |
| useExample | 12322 | 5 | — | 0160-examples.js |
| openExamples | 12327 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12361 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12401 | 7 | — | 0170-catalogs.js |
| catName | 12445 | 1 | — | 0170-catalogs.js |
| openCatalog | 12564 | 73 | — | 0170-catalogs.js |
| localName | 12642 | 6 | — | 0170-catalogs.js |
| catalogRow | 12648 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12689 | 11 | — | 0170-catalogs.js |
| useItem | 12700 | 5 | — | 0170-catalogs.js |
| unitText | 12742 | 5 | — | 0170-catalogs.js |
| loadSugData | 12747 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12754 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12782 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12798 | 15 | — | 0170-catalogs.js |
| unitsIn | 12815 | 14 | — | 0170-catalogs.js |
| unitNote | 12829 | 1 | — | 0170-catalogs.js |
| conversionChips | 12864 | 13 | — | 0170-catalogs.js |
| nameChips | 12879 | 40 | — | 0170-catalogs.js |
| unitCategory | 12920 | 4 | — | 0170-catalogs.js |
| showSuggest | 12924 | 11 | — | 0170-catalogs.js |
| applySuggest | 12936 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12957 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12999 | 62 | — | 0170-catalogs.js |
| argContext | 13067 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13086 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13122 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13150 | 1 | — | 0180-plot.js |
| topParts | 13152 | 12 | — | 0180-plot.js |
| topEquals | 13165 | 9 | — | 0180-plot.js |
| polarText | 13175 | 1 | — | 0180-plot.js |
| lineItems | 13177 | 28 | — | 0180-plot.js |
| equal2dKey | 13209 | 1 | — | 0180-plot.js |
| equal2dFor | 13210 | 9 | — | 0180-plot.js |
| plotItems | 13219 | 7 | — | 0180-plot.js |
| itemDefines | 13229 | 1 | — | 0180-plot.js |
| boxKind | 13244 | 1 | — | 0180-plot.js |
| tRange | 13246 | 1 | — | 0180-plot.js |
| sampleCurve | 13248 | 27 | — | 0180-plot.js |
| marchCells | 13277 | 48 | — | 0180-plot.js |
| gridAxis | 13325 | 1 | — | 0180-plot.js |
| computeImplicit | 13327 | 50 | — | 0180-plot.js |
| implicitWindow | 13378 | 8 | — | 0180-plot.js |
| shownExpr | 13389 | 1 | — | 0180-plot.js |
| setItems | 13390 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13430 | 1 | — | 0190-sliders.js |
| sliderLetters | 13432 | 10 | — | 0190-sliders.js |
| withSliders | 13443 | 4 | — | 0190-sliders.js |
| sliderOf | 13450 | 9 | — | 0190-sliders.js |
| sliderSet | 13459 | 5 | — | 0190-sliders.js |
| sliderValues | 13464 | 5 | — | 0190-sliders.js |
| sliderShown | 13469 | 1 | — | 0190-sliders.js |
| sliderBox | 13472 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13600 | 22 | — | 0190-sliders.js |
| sliderGif | 13624 | 39 | — | 0190-sliders.js |
| frameWithBand | 13664 | 12 | — | 0190-sliders.js |
| closedCurve | 13678 | 6 | — | 0190-sliders.js |
| selfCrossings | 13690 | 35 | — | 0190-sliders.js |
| crossesItself | 13725 | 38 | — | 0190-sliders.js |
| overlapShare | 13766 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13802 | 1 | — | 0190-sliders.js |
| curveValue | 13803 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13819 | 23 | — | 0190-sliders.js |
| computeCurves | 13842 | 12 | — | 0190-sliders.js |
| curvesBox | 13855 | 8 | — | 0190-sliders.js |
| drawCurves | 13863 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13883 | 10 | — | 0190-sliders.js |
| openPlot | 13893 | 211 | — | 0190-sliders.js |
| openPlotWith | 14112 | 30 | — | 0190-sliders.js |
| askEngine | 14147 | 4 | — | 0190-sliders.js |
| askNumber | 14156 | 4 | — | 0190-sliders.js |
| askText | 14162 | 1 | — | 0190-sliders.js |
| withoutC | 14166 | 8 | — | 0190-sliders.js |
| applyPending | 14175 | 45 | — | 0190-sliders.js |
| compute | 14220 | 98 | — | 0190-sliders.js |
| autoView | 14318 | 50 | — | 0190-sliders.js |
| ctlRoom | 14369 | 4 | — | 0190-sliders.js |
| withoutRoom | 14374 | 5 | — | 0190-sliders.js |
| gifRoom | 14380 | 5 | — | 0190-sliders.js |
| niceStep | 14385 | 6 | — | 0190-sliders.js |
| fmt | 14392 | 7 | — | 0190-sliders.js |
| gridValues | 14401 | 8 | — | 0190-sliders.js |
| viewOk | 14410 | 4 | — | 0190-sliders.js |
| draw | 14414 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14525 | 27 | — | 0190-sliders.js |
| shortValue | 14554 | 10 | — | 0190-sliders.js |
| zoom | 14564 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14595 | 134 | — | 0190-sliders.js |
| showPoint | 14729 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14755 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14803 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14804 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14809 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14825 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14829 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14830 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14845 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14874 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14884 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14905 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14957 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14962 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14964 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14968 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14979 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14990 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15000 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15026 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15042 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15063 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15070 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15077 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15096 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15116 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15129 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15158 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15163 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15176 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15186 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15206 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15229 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15235 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15242 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15261 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15292 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15304 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15317 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15319 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15324 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15330 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15331 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15333 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15334 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15341 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15352 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15380 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15448 | 62 | — | 0230-area.js |
| syncAreaBox | 15511 | 8 | — | 0230-area.js |
| setAreaOpen | 15521 | 11 | — | 0230-area.js |
| revToggled | 15534 | 11 | — | 0230-area.js |
| revFailed | 15553 | 6 | — | 0230-area.js |
| revLit | 15559 | 1 | — | 0230-area.js |
| revTo3d | 15560 | 25 | — | 0230-area.js |
| revHint | 15587 | 13 | — | 0230-area.js |
| revReady | 15602 | 7 | — | 0230-area.js |
| buildShapes | 15613 | 27 | — | 0230-area.js |
| buildShapes2d | 15640 | 1 | — | 0230-area.js |
| drawShape2d | 15643 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15655 | 23 | — | 0230-area.js |
| areaG | 15678 | 1 | — | 0230-area.js |
| areaTyped | 15682 | 1 | — | 0230-area.js |
| areaPairChanged | 15683 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15755 | 16 | — | 0230-area.js |
| findCrossings | 15775 | 35 | — | 0230-area.js |
| crossingsOver | 15813 | 12 | — | 0230-area.js |
| niceNumber | 15827 | 14 | — | 0230-area.js |
| short | 15841 | 1 | — | 0230-area.js |
| splitRoots | 15843 | 8 | — | 0230-area.js |
| computeArea | 15854 | 11 | — | 0230-area.js |
| areaNotDrawn | 15866 | 10 | — | 0230-area.js |
| areaKey | 15877 | 4 | — | 0230-area.js |
| showAreaMode | 15881 | 7 | — | 0230-area.js |
| setAreaMode | 15888 | 11 | — | 0230-area.js |
| revealArea | 15900 | 9 | — | 0230-area.js |
| computeAreaOnly | 15910 | 75 | — | 0230-area.js |
| seriesY | 15987 | 11 | — | 0230-area.js |
| drawArea | 15998 | 88 | — | 0230-area.js |
| fmtK | 16087 | 5 | — | 0230-area.js |
| revState | 16093 | 4 | — | 0230-area.js |
| revUndoable | 16097 | 12 | — | 0230-area.js |
| revRestore | 16109 | 7 | — | 0230-area.js |
| revOpen | 16117 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16136 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16137 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16139 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16144 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16156 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16159 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16174 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16208 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16215 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16223 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16244 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16254 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16258 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16313 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16315 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16453 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16480 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16563 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16709 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16741 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16754 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16770 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16771 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16773 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16785 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16798 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16805 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16809 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16820 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17026 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17043 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17208 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17226 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17229 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17253 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17273 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17280 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17305 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17318 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17384 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17497 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17532 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17545 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17575 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17597 | 1 | — | 0260-volume.js |
| shapeTo3d | 17599 | 7 | — | 0260-volume.js |
| buildVolume3d | 17606 | 143 | — | 0260-volume.js |
| volumeAuto | 17751 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17763 | 6 | — | 0260-volume.js |
| drawSphere | 17771 | 26 | — | 0260-volume.js |
| clearVolume | 17798 | 8 | — | 0260-volume.js |
| setVolumeShade | 17808 | 15 | — | 0260-volume.js |
| solidNow | 17831 | 7 | — | 0260-volume.js |
| showSolidValues | 17838 | 17 | — | 0260-volume.js |
| solidRefresh | 17856 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17861 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17868 | 30 | — | 0260-volume.js |
| volumeSetup | 17899 | 10 | — | 0260-volume.js |
| realRegion | 17919 | 10 | — | 0260-volume.js |
| findRealRegion | 17929 | 58 | — | 0260-volume.js |
| signChanges | 17988 | 9 | — | 0260-volume.js |
| polar | 17997 | 1 | — | 0260-volume.js |
| regionExpr | 18000 | 6 | — | 0260-volume.js |
| regionNumeric | 18008 | 10 | — | 0260-volume.js |
| regionDigits | 18019 | 1 | — | 0260-volume.js |
| regionExact | 18025 | 1 | — | 0260-volume.js |
| regionIntegral | 18028 | 9 | — | 0260-volume.js |
| aboutValue | 18038 | 1 | — | 0260-volume.js |
| computeVolume | 18041 | 32 | — | 0260-volume.js |
| encOffer | 18076 | 9 | — | 0260-volume.js |
| computeSurface | 18087 | 64 | — | 0260-volume.js |
| encD | 18174 | 1 | — | 0260-volume.js |
| encGrid | 18176 | 5 | — | 0260-volume.js |
| encParts | 18182 | 22 | — | 0260-volume.js |
| encEdge | 18206 | 14 | — | 0260-volume.js |
| nearSimples | 18221 | 12 | — | 0260-volume.js |
| nearSimple | 18233 | 1 | — | 0260-volume.js |
| shiftSq | 18235 | 1 | — | 0260-volume.js |
| encValues | 18237 | 1 | — | 0260-volume.js |
| encRound | 18239 | 39 | — | 0260-volume.js |
| encRect | 18280 | 33 | — | 0260-volume.js |
| encSum | 18315 | 28 | — | 0260-volume.js |
| encNumeric | 18345 | 6 | — | 0260-volume.js |
| encText | 18352 | 12 | — | 0260-volume.js |
| encExpr | 18366 | 13 | — | 0260-volume.js |
| encIntegral | 18381 | 20 | — | 0260-volume.js |
| encRegion | 18404 | 34 | — | 0260-volume.js |
| computeEnclosed | 18439 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18529 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18530 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18543 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18555 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18576 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18578 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18678 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18751 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18768 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18768 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18770 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18777 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18792 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18800 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18806 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18840 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18850 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18862 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18946 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18952 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18961 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19040 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19042 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19051 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19076 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19107 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19173 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19193 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19206 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19217 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19218 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19224 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19282 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19283 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19283 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19284 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19285 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19286 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19287 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19324 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19338 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19339 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19345 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19369 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19378 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19413 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19420 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19423 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19430 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19448 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19452 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19478 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19485 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19490 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19491 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19678 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19691 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19741 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19749 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19765 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19799 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19817 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19818 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19825 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19831 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19843 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19848 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19863 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19882 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19903 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19953 | 10 | — | 0290-3d-plot-1.js |
| labText | 19964 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19967 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19968 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19979 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19994 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19999 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20018 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20033 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20062 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20064 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20066 | 1 | — | 0290-3d-plot-1.js |
| digits | 20068 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20078 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20082 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20089 | 29 | — | 0290-3d-plot-1.js |
| digText | 20119 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20128 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20130 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20132 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20136 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20148 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20228 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20237 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20253 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20260 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20433 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20460 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20489 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20510 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20522 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20535 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20548 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20606 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20609 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20638 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20716 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20747 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20788 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20833 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20840 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20846 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20855 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20860 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20866 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20867 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20868 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20872 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20873 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20874 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20882 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20934 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20958 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21015 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21045 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21078 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21102 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21109 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21168 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21175 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21386 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21405 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21448 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21451 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21452 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21454 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21458 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21464 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21579 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21628 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21648 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21783 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21796 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21853 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21974 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22139 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22182 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22383 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22404 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22406 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22417 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22436 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22467 | 1 | — | 0310-3d-plot-3.js |
| pp | 22469 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22472 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22479 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22489 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22496 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22534 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22574 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22582 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22589 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22619 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22621 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22628 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22645 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22659 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22734 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22849 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22919 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22948 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23001 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23026 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23085 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23097 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23349 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23353 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24140 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24153 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24174 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24205 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24425 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24426 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24428 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24437 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24438 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24440 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24443 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24444 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24450 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24461 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24462 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24475 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24508 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24522 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24542 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24565 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24589 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24610 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24625 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24645 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24671 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24682 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24706 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24719 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24745 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25282 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25288 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25290 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25309 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25367 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25371 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25377 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25385 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25397 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25603 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25606 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25609 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25610 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25611 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25637 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25644 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25656 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25665 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25685 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25708 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25714 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25718 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25737 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25775 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25819 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25853 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25855 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25856 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25862 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25864 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25876 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25889 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25901 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25912 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25931 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25944 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25966 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25973 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25985 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25990 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26035 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26063 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26078 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26115 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26183 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26403 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26428 | 14 | — | 0380-user-definitions.js |
| noteNames | 26443 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26462 | 8 | — | 0380-user-definitions.js |
| noArgument | 26471 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26472 | 27 | — | 0380-user-definitions.js |
| renameDef | 26503 | 9 | — | 0380-user-definitions.js |
| defsNow | 26513 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26519 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26535 | 1 | — | 0380-user-definitions.js |
| openDefs | 26536 | 153 | — | 0380-user-definitions.js |
| updateVarsBtn | 26690 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26698 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26717 | 9 | — | 0390-exchange-rates.js |
| openRates | 26726 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26760 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26770 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26771 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26780 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26791 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26801 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26845 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26866 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26878 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26891 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26904 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26905 | 28 | — | 0400-history-search-selection.js |
| selKey | 26938 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26939 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26963 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26988 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26996 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27025 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27033 | 12 | — | 0400-history-search-selection.js |
| selMore | 27045 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27118 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27123 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27135 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27136 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27152 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27161 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27187 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27213 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27227 | 7 | — | 0410-memory-keys.js |
| showMemory | 27234 | 10 | — | 0410-memory-keys.js |
| memOp | 27250 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27268 | 3 | — | 0410-memory-keys.js |
| memAdd | 27273 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27341 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27350 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27355 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27372 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27382 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27388 | 5 | — | 0420-what-is-new.js |
| closeNews | 27395 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27396 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27452 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27475 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27476 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27479 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27490 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27492 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27521 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27531 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27536 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27545 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27595 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27597 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27613 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27622 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27631 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27649 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27671 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27689 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27698 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27715 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27718 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27724 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27733 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27743 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27754 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27778 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27800 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27814 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27820 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27826 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27841 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27945 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27952 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27980 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27986 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27995 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28002 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28009 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28011 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28017 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28022 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28027 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28028 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28029 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28038 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28043 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28054 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28061 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28085 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28088 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28105 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28136 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28143 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28146 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28149 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28153 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28164 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28183 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28402 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28420 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28422 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28430 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28433 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28442 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28449 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28456 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28484 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28485 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28489 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28501 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28515 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28577 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28610 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28698 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28711 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28744 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28808 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28810 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28848 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28857 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28858 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28860 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28860 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28862 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28864 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28873 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28877 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28879 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28892 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28896 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28897 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28901 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28960 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28970 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28980 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29078 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29152 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29201 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29275 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29315 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29321 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29379 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29386 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29388 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29408 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29409 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29410 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29412 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29415 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29416 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29462 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29477 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29481 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29487 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29493 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29539 | 1 | — | 0450-conversion.js |
| fuelFrom | 29540 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29543 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29562 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29564 | 5 | — | 0460-statistics-1.js |
| statNum | 29570 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29585 | 5 | — | 0460-statistics-1.js |
| statVal | 29594 | 4 | — | 0460-statistics-1.js |
| statPlain | 29606 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29617 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29629 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29641 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29654 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29661 | 4 | — | 0460-statistics-1.js |
| statMedian | 29671 | 1 | — | 0460-statistics-1.js |
| statSum | 29675 | 5 | — | 0460-statistics-1.js |
| statOne | 29681 | 17 | — | 0460-statistics-1.js |
| allSame | 29701 | 1 | — | 0460-statistics-1.js |
| statLine | 29704 | 17 | — | 0460-statistics-1.js |
| statR2 | 29723 | 10 | — | 0460-statistics-1.js |
| statModels | 29734 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29851 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29864 | 21 | — | 0460-statistics-1.js |
| slipKey | 29913 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29915 | 155 | — | 0460-statistics-1.js |
| importDecode | 30085 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30102 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30123 | 7 | — | 0460-statistics-1.js |
| importParse | 30131 | 33 | — | 0460-statistics-1.js |
| importFailText | 30164 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30175 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30190 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30265 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30289 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30295 | 2 | — | 0460-statistics-1.js |
| noteWord | 30299 | 1 | — | 0460-statistics-1.js |
| noteUses | 30301 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30315 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30989 | 9 | — | 0460-statistics-1.js |
| DISTS | 30999 | 7 | — | 0460-statistics-1.js |
| distCheck | 31008 | 7 | — | 0460-statistics-1.js |
| distPdf | 31016 | 14 | — | 0460-statistics-1.js |
| distMoments | 31051 | 7 | — | 0470-statistics-2.js |
| distRange | 31058 | 8 | — | 0470-statistics-2.js |
| distExpr | 31072 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31089 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31132 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31160 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31176 | 8 | — | 0470-statistics-2.js |
| tickNum | 31184 | 1 | — | 0470-statistics-2.js |
| binStep | 31188 | 10 | — | 0470-statistics-2.js |
| statPoly | 31199 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31220 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31222 | 1 | — | 0470-statistics-2.js |
| statsNow | 31228 | 1 | — | 0470-statistics-2.js |
| statsWith | 31235 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31247 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31270 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31284 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32026 | 5 | — | 0470-statistics-2.js |
| convertPane | 32033 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32040 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32464 | 1 | — | 0480-tools-1.js |
| toolMatches | 32465 | 6 | — | 0480-tools-1.js |
| toolTexts | 32476 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32489 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32498 | 4 | — | 0480-tools-1.js |
| toolMoment | 32507 | 1 | — | 0480-tools-1.js |
| toolCopy | 32508 | 1 | — | 0480-tools-1.js |
| toolKeep | 32509 | 1 | — | 0480-tools-1.js |
| toolMemo | 32511 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32512 | 1 | — | 0480-tools-1.js |
| itApi | 32513 | 8 | — | 0480-tools-1.js |
| loadCAD | 32522 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32528 | 4 | — | 0480-tools-1.js |
| cadApi | 32532 | 12 | — | 0480-tools-1.js |
| openCAD | 32544 | 4 | — | 0480-tools-1.js |
| pickCad | 32550 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32575 | 8 | — | 0480-tools-1.js |
| cadArrived | 32583 | 26 | — | 0480-tools-1.js |
| loadAR | 32610 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32613 | 4 | — | 0480-tools-1.js |
| arApi | 32619 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32626 | 3 | — | 0480-tools-1.js |
| loadTech | 32632 | 4 | — | 0480-tools-1.js |
| jsonOf | 32636 | 1 | — | 0480-tools-1.js |
| techApi | 32637 | 23 | — | 0480-tools-1.js |
| openTech | 32660 | 3 | — | 0480-tools-1.js |
| openToolLine | 32664 | 1 | — | 0480-tools-1.js |
| itKindOf | 32669 | 15 | — | 0480-tools-1.js |
| itWork | 32684 | 4 | — | 0480-tools-1.js |
| itPreview | 32689 | 8 | — | 0480-tools-1.js |
| itCommit | 32698 | 11 | — | 0480-tools-1.js |
| updateItBand | 32712 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32728 | 3 | — | 0480-tools-1.js |
| useTool | 32731 | 11 | — | 0480-tools-1.js |
| toolRow | 32742 | 5 | — | 0480-tools-1.js |
| openTools | 32747 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32813 | 2 | — | 0480-tools-1.js |
| PV | 32816 | 23 | — | 0480-tools-1.js |
| PHYS | 32841 | 144 | — | 0480-tools-1.js |
| sigDigits | 32986 | 8 | — | 0480-tools-1.js |
| sigRound | 32996 | 13 | — | 0480-tools-1.js |
| unitShow | 33010 | 1 | — | 0480-tools-1.js |
| supNum | 33011 | 1 | — | 0480-tools-1.js |
| unitDim | 33014 | 8 | — | 0480-tools-1.js |
| closedExpr | 33025 | 1 | — | 0480-tools-1.js |
| physValue | 33026 | 16 | — | 0480-tools-1.js |
| physParse | 33043 | 6 | — | 0480-tools-1.js |
| physSolve | 33050 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33092 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33287 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33288 | 1 | — | 0480-tools-1.js |
| prRng | 33291 | 5 | — | 0480-tools-1.js |
| prGcd | 33296 | 1 | — | 0480-tools-1.js |
| prQ | 33297 | 1 | — | 0480-tools-1.js |
| prQtext | 33298 | 1 | — | 0480-tools-1.js |
| prPoly | 33301 | 9 | — | 0480-tools-1.js |
| prMake | 33311 | 75 | — | 0480-tools-1.js |
| prSteps | 33387 | 1 | — | 0480-tools-1.js |
| prAsk | 33388 | 6 | — | 0480-tools-1.js |
| prAnswer | 33395 | 8 | — | 0480-tools-1.js |
| prParts | 33404 | 7 | — | 0480-tools-1.js |
| prJudge | 33412 | 23 | — | 0480-tools-1.js |
| prHint | 33436 | 11 | — | 0480-tools-1.js |
| prRedo | 33447 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33448 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33449 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33453 | 2 | — | 0480-tools-1.js |
| prIsIT | 33455 | 1 | — | 0480-tools-1.js |
| prSub | 33456 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33457 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33458 | 76 | — | 0480-tools-1.js |
| prAskIT | 33534 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33560 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33572 | 18 | — | 0480-tools-1.js |
| prHintIT | 33591 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33619 | 32 | — | 0480-tools-1.js |
| itGoName | 33767 | 6 | — | 0490-tools-2.js |
| itGo | 33773 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33778 | 23 | — | 0490-tools-2.js |
| openITIndex | 33801 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33815 | 13 | — | 0490-tools-2.js |
| prPrint | 33828 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33838 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33948 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34032 | 1 | — | 0490-tools-2.js |
| cardOf | 34041 | 1 | — | 0490-tools-2.js |
| levelName | 34042 | 1 | — | 0490-tools-2.js |
| openLearn | 34043 | 30 | — | 0490-tools-2.js |
| cardGraph | 34074 | 37 | — | 0490-tools-2.js |
| cardExample | 34115 | 18 | — | 0490-tools-2.js |
| cardSection | 34133 | 1 | — | 0490-tools-2.js |
| symLearned | 34150 | 1 | — | 0490-tools-2.js |
| symDictInto | 34151 | 26 | — | 0490-tools-2.js |
| symExample | 34181 | 7 | — | 0490-tools-2.js |
| symSlider | 34189 | 28 | — | 0490-tools-2.js |
| openSymCard | 34218 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34245 | 33 | — | 0490-tools-2.js |
| openCard | 34279 | 34 | — | 0490-tools-2.js |
| autoArgs | 34314 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34324 | 27 | — | 0490-tools-2.js |
| keyWhere | 34355 | 8 | — | 0490-tools-2.js |
| howShown | 34363 | 1 | — | 0490-tools-2.js |
| howGo | 34364 | 1 | — | 0490-tools-2.js |
| howRow | 34365 | 9 | — | 0490-tools-2.js |
| cardForLine | 34375 | 24 | — | 0490-tools-2.js |
| cardKeys | 34400 | 1 | — | 0490-tools-2.js |
| cardHow | 34405 | 7 | — | 0490-tools-2.js |
| lsE | 34413 | 1 | — | 0490-tools-2.js |
| lsS | 34414 | 1 | — | 0490-tools-2.js |
| ownText | 34416 | 1 | — | 0490-tools-2.js |
| lessonFill | 34427 | 10 | — | 0490-tools-2.js |
| prHow | 34439 | 1 | — | 0490-tools-2.js |
| unitSheet | 34442 | 10 | — | 0490-tools-2.js |
| newestLine | 34455 | 1 | — | 0490-tools-2.js |
| openToolId | 34456 | 1 | — | 0490-tools-2.js |
| open3dTry | 34457 | 7 | — | 0490-tools-2.js |
| needLine | 34464 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34465 | 36 | — | 0490-tools-2.js |
| openAppCard | 34501 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34520 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34525 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34533 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34545 | 8 | — | 0500-lists.js |
| openLists | 34553 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34563 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34630 | 2 | — | 0510-result-actions.js |
| copyActs | 34632 | 1 | — | 0510-result-actions.js |
| valueSheet | 34633 | 6 | — | 0510-result-actions.js |
| resultSheet | 34647 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34660 | 7 | — | 0510-result-actions.js |
| keepResult | 34674 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34848 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35056 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35098 | 1 | — | 0520-settings.js |
| updateChips | 35099 | 12 | — | 0520-settings.js |
| fitBar | 35119 | 6 | — | 0520-settings.js |
| fitEntry | 35139 | 15 | — | 0520-settings.js |
| fieldInSight | 35155 | 6 | — | 0520-settings.js |
| newScreen | 35165 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35175 | 10 | — | 0520-settings.js |
| precisionOther | 35186 | 6 | — | 0520-settings.js |
| cycle | 35192 | 7 | — | 0520-settings.js |
| quickNow | 35203 | 1 | — | 0520-settings.js |
| quickSheet | 35204 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35226 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35248 | 5 | — | 0530-about.js |
| shareApp | 35254 | 6 | — | 0530-about.js |
| sendFeedback | 35262 | 9 | — | 0530-about.js |
| openAbout | 35271 | 51 | — | 0530-about.js |
| loadLicenses | 35323 | 10 | — | 0530-about.js |
| openLicenses | 35333 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35363 | 1 | — | 0540-pro.js |
| proPrompt | 35369 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35406 | 5 | — | 0540-pro.js |
| openTerms | 35414 | 1 | — | 0540-pro.js |
| cautionLine | 35420 | 4 | — | 0540-pro.js |
| joinSentences | 35425 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35430 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35442 | 1 | — | 0540-pro.js |
| PRO_LINE | 35444 | 24 | — | 0540-pro.js |
| PRO_INFO | 35469 | 32 | — | 0540-pro.js |
| proFeatures | 35505 | 7 | — | 0540-pro.js |
| proIco | 35535 | 6 | — | 0540-pro.js |
| freeFeatures | 35542 | 6 | — | 0540-pro.js |
| openPro | 35548 | 7 | — | 0540-pro.js |
| proStrip | 35559 | 18 | — | 0540-pro.js |
| fillPro | 35577 | 78 | — | 0540-pro.js |
| buyPro | 35655 | 4 | — | 0540-pro.js |
| restorePro | 35659 | 5 | — | 0540-pro.js |
| proChanged | 35665 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35681 | 30 | — | 0550-export.js |
| plainNumber | 35716 | 4 | — | 0550-export.js |
| clearHistImport | 35728 | 4 | histImport | 0550-export.js |
| importHistory | 35732 | 6 | histImport | 0550-export.js |
| csvContext | 35753 | 6 | — | 0550-export.js |
| readContext | 35759 | 13 | — | 0550-export.js |
| mapSnapshot | 35772 | 1 | — | 0550-export.js |
| fitFormOk | 35777 | 1 | — | 0550-export.js |
| histArith | 35778 | 1 | — | 0550-export.js |
| histValueOk | 35779 | 1 | — | 0550-export.js |
| saysExact | 35782 | 1 | — | 0550-export.js |
| keptValueOk | 35783 | 1 | — | 0550-export.js |
| histDec | 35791 | 1 | — | 0550-export.js |
| histKindCell | 35799 | 1 | — | 0550-export.js |
| histValueCell | 35807 | 1 | — | 0550-export.js |
| histSolFits | 35810 | 9 | — | 0550-export.js |
| histValueFits | 35822 | 21 | — | 0550-export.js |
| histToolFromFile | 35847 | 15 | — | 0550-export.js |
| exprForm | 35866 | 1 | — | 0550-export.js |
| histKeyExpr | 35867 | 1 | — | 0550-export.js |
| histFromComma | 35869 | 7 | — | 0550-export.js |
| histFromFile | 35880 | 6 | — | 0550-export.js |
| histExprFromFile | 35889 | 4 | — | 0550-export.js |
| histMinute | 35895 | 1 | — | 0550-export.js |
| histFileSame | 35908 | 23 | — | 0550-export.js |
| histAnswerKey | 35934 | 6 | — | 0550-export.js |
| histSameLine | 35943 | 2 | — | 0550-export.js |
| renumberRead | 35949 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35964 | 6 | — | 0550-export.js |
| parseHistoryFile | 35971 | 94 | — | 0550-export.js |
| histCsvKey | 36090 | 1 | — | 0550-export.js |
| readHistoryFile | 36099 | 85 | histPinned | 0550-export.js |
| historyFileText | 36188 | 1 | — | 0550-export.js |
| exportHistory | 36191 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36222 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36227 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36235 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36245 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36251 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36260 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36278 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36308 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36331 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36338 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36374 | 7 | — | 0570-back-pause.js |
| resetKeys | 36385 | 5 | — | 0570-back-pause.js |
| resetSheet | 36390 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36415 | 12 | — | 0570-back-pause.js |
| undoReady | 36429 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36433 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36435 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36438 | 7 | — | 0570-back-pause.js |
| resetAll | 36445 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36475 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36484 | 23 | — | 0570-back-pause.js |
| defsOf | 36507 | 1 | — | 0570-back-pause.js |
| namesGone | 36509 | 10 | — | 0570-back-pause.js |
| putBackLater | 36522 | 7 | — | 0570-back-pause.js |
| lostSheet | 36531 | 10 | — | 0570-back-pause.js |
| resetUndo | 36541 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36602 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36611 | 4 | — | 0570-back-pause.js |
| plainObj | 36615 | 1 | — | 0570-back-pause.js |
| keptInner | 36617 | 1 | — | 0570-back-pause.js |
| nameOk | 36619 | 1 | — | 0570-back-pause.js |
| textOk | 36620 | 1 | — | 0570-back-pause.js |
| defVarOk | 36621 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36622 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36625 | 2 | — | 0570-back-pause.js |
| backupValue | 36628 | 57 | — | 0570-back-pause.js |
| backupCheck | 36688 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36737 | 4 | — | 0570-back-pause.js |
| utf8Size | 36762 | 10 | — | 0570-back-pause.js |
| megabytes | 36772 | 1 | — | 0570-back-pause.js |
| groupedInt | 36773 | 1 | — | 0570-back-pause.js |
| backupOver | 36775 | 35 | — | 0570-back-pause.js |
| backupData | 36811 | 24 | — | 0570-back-pause.js |
| backupExport | 36835 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36872 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36886 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36904 | 13 | — | 0570-back-pause.js |
| backupArrived | 36918 | 7 | — | 0570-back-pause.js |
| backupSheet | 36926 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36956 | 1 | — | 0570-back-pause.js |
| defineEach | 36958 | 13 | — | 0570-back-pause.js |
| backupApply | 36971 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37022 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37023 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37056 | 3 | — | 0580-boot.js |
| activeSkin | 37059 | 1 | — | 0580-boot.js |
| skinFace | 37061 | 6 | — | 0580-boot.js |
| openSettingAt | 37068 | 8 | — | 0580-boot.js |
| openThemes | 37077 | 5 | — | 0580-boot.js |
| closeSkinTip | 37087 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37088 | 21 | skinTip | 0580-boot.js |
| tellBars | 37112 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37122 | 7 | — | 0580-boot.js |
| addKeyHint | 37130 | 4 | — | 0580-boot.js |
| syncKeyHints | 37134 | 6 | — | 0580-boot.js |
| fitKeyHints | 37142 | 13 | — | 0580-boot.js |
| applyTheme | 37156 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37187 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37211 | 19 | — | 0580-boot.js |
| chooseLanguage | 37233 | 5 | — | 0580-boot.js |
| langAutoLabel | 37239 | 5 | — | 0580-boot.js |
| langAutoNote | 37244 | 1 | — | 0580-boot.js |
| setLanguage | 37245 | 25 | — | 0580-boot.js |
| boot | 37294 | 29 | — | 0580-boot.js |
| startupMark | 37328 | 8 | — | 0580-boot.js |
| startEngine | 37336 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
