# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,623、ページの関数の一番上の関数 1,678、共有の変数（let）125。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23579 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31524 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30555 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24971 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5426 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23323 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26409 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32280 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28423 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14117 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35088 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17045 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25623 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22408 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9296 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19716 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33332 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21401 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20486 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17268 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22200 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11693 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30155 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26769 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33081 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16788 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17831 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4899 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16540 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14820 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11861 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1817 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2812 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28657 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1639 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11035 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1824 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2316 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2552 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26950 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8413 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27078 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30428 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1821 | 52 | 2 | keepLine, releaseKept |
| histSel | 1799 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1826 | 7 | 2 | liveCell, liveCellOff |
| page | 2108 | 7 | 2 | setPage, settingsChanged |
| sugData | 12848 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1801 | 5 | 2 | memAdd, memOp |
| backupTip | 37251 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1799 | 4 | 2 | closeNews, showNews |
| fromBand | 1827 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5390 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5390 | 3 | 2 | commit, commitWork |
| skinTip | 37316 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1799 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1826 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1897 | 2 | 2 | autoFold, foldKeys |
| refitT | 806 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 887 | 1 | 2 | openSettings, saveSettings |
| livePending | 1825 | 1 | 2 | exprChanged, showPreview |
| keyDone | 2822 | 1 | 2 | action, insert |
| commitWaiting | 5390 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12246 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12848 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35955 | 1 | 2 | clearHistImport, importHistory |
| S | 855 | 81 | 1 | openSettings |
| NF | 926 | 44 | 1 | applyNumFmt |
| commaMode | 926 | 34 | 1 | applyNumFmt |
| engineReady | 3518 | 11 | 1 | startEngine |
| ansNos | 1657 | 10 | 1 | setAnsNos |
| PRO | 1203 | 6 | 1 | proChanged |
| keysFolded | 2360 | 6 | 1 | foldKeys |
| dualKeys | 2316 | 5 | 1 | applyDualKeys |
| histTouching | 1840 | 4 | 1 | histTouchEnd |
| rpnKeys | 2271 | 4 | 1 | buildKeypad |
| digitsSeen | 27861 | 4 | 1 | digitsMark |
| histReveal | 1830 | 3 | 1 | revealHistLine |
| pinch | 1957 | 3 | 1 | bindPinch |
| engineName | 35468 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1825 | 2 | 1 | showPreview |
| progEl | 2488 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5390 | 2 | 1 | commitWork |
| flashTimer | 5713 | 2 | 1 | flashRecorded |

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
| buildKeypad | 2272 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2318 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2341 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2342 | 12 | — | 0080-elements-1.js |
| foldKeys | 2361 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2377 | 35 | — | 0080-elements-1.js |
| setPage | 2412 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2425 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2438 | 9 | — | 0080-elements-1.js |
| progOn | 2458 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2459 | 4 | — | 0080-elements-1.js |
| progType | 2464 | 7 | — | 0080-elements-1.js |
| progInt | 2472 | 5 | — | 0080-elements-1.js |
| progParts | 2477 | 11 | — | 0080-elements-1.js |
| progBand | 2489 | 10 | progEl | 0080-elements-1.js |
| progSave | 2499 | 1 | — | 0080-elements-1.js |
| rpnClean | 2515 | 10 | — | 0080-elements-1.js |
| rpnItem | 2526 | 8 | — | 0080-elements-1.js |
| rpnLine | 2535 | 1 | — | 0080-elements-1.js |
| rpnFill | 2537 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2544 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2551 | 1 | — | 0080-elements-1.js |
| rpnSave | 2553 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2554 | 1 | — | 0080-elements-1.js |
| rpnKey | 2558 | 7 | — | 0080-elements-1.js |
| rpnArg | 2568 | 14 | — | 0080-elements-1.js |
| rpnWork | 2585 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2595 | 1 | — | 0080-elements-1.js |
| rpnTake | 2596 | 15 | — | 0080-elements-1.js |
| rpnOp | 2611 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2636 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2647 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2658 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2664 | 7 | — | 0080-elements-1.js |
| rpnShown | 2675 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2688 | 29 | rpnEl | 0080-elements-1.js |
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
| insert | 2823 | 34 | keyDone | 0080-elements-1.js |
| naturalKey | 2862 | 17 | — | 0080-elements-1.js |
| naturalMove | 2881 | 11 | — | 0080-elements-1.js |
| mlOn | 2900 | 1 | — | 0080-elements-1.js |
| mlSetup | 2911 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2942 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2944 | 1 | — | 0080-elements-1.js |
| mlFromField | 2948 | 22 | — | 0080-elements-1.js |
| mlPlain | 2970 | 5 | — | 0080-elements-1.js |
| mlChanged | 2977 | 9 | — | 0080-elements-1.js |
| mlText | 2986 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2987 | 2 | — | 0080-elements-1.js |
| mlWords | 2990 | 5 | — | 0080-elements-1.js |
| mlInsert | 2996 | 14 | — | 0080-elements-1.js |
| mlAction | 3011 | 8 | — | 0080-elements-1.js |
| action | 3019 | 89 | keyDone | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3344 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3345 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3379 | 1 | — | 0086-key-modes.js |
| kmParen | 3381 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3387 | 5 | — | 0086-key-modes.js |
| kmBuild | 3392 | 12 | — | 0086-key-modes.js |
| kmTitle | 3404 | 1 | — | 0086-key-modes.js |
| kmChoose | 3405 | 5 | — | 0086-key-modes.js |
| kmSet | 3410 | 4 | — | 0086-key-modes.js |
| kmSync | 3415 | 22 | — | 0086-key-modes.js |
| kmLeave | 3438 | 1 | — | 0086-key-modes.js |
| focusExpr | 3439 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3452 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3471 | 9 | — | 0090-elements-2.js |
| givenExpr | 3487 | 21 | — | 0090-elements-2.js |
| normalizeField | 3508 | 7 | — | 0090-elements-2.js |
| noteField | 3525 | 9 | — | 0090-elements-2.js |
| stepField | 3534 | 13 | — | 0090-elements-2.js |
| syncTyping | 3549 | 1 | — | 0090-elements-2.js |
| exprChanged | 3550 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3571 | 1 | — | 0090-elements-2.js |
| asRead | 3572 | 1 | — | 0090-elements-2.js |
| treeProblem | 3574 | 17 | — | 0090-elements-2.js |
| isOpen | 3592 | 1 | — | 0090-elements-2.js |
| updateMathView | 3596 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3626 | 9 | — | 0090-elements-2.js |
| mathMarks | 3638 | 9 | — | 0090-elements-2.js |
| naturalSource | 3651 | 8 | — | 0090-elements-2.js |
| revealAt | 3659 | 10 | — | 0090-elements-2.js |
| revealIn | 3670 | 5 | — | 0090-elements-2.js |
| inputNotes | 3707 | 75 | — | 0090-elements-2.js |
| withNotes | 3784 | 10 | — | 0090-elements-2.js |
| previewFor | 3796 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3821 | 9 | — | 0090-elements-2.js |
| previewRefs | 3833 | 9 | — | 0090-elements-2.js |
| runPreview | 3842 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3879 | 16 | — | 0090-elements-2.js |
| shownText | 3896 | 6 | — | 0090-elements-2.js |
| displayResult | 3902 | 6 | — | 0090-elements-2.js |
| copyResultText | 3910 | 5 | — | 0090-elements-2.js |
| latexOf | 3918 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3952 | 20 | — | 0090-elements-2.js |
| ungroupText | 3974 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3980 | 4 | — | 0090-elements-2.js |
| resultText | 3984 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3995 | 40 | — | 0090-elements-2.js |
| supText | 4048 | 1 | — | 0090-elements-2.js |
| topApprox | 4050 | 13 | — | 0090-elements-2.js |
| resultLines | 4064 | 7 | — | 0090-elements-2.js |
| hasUnits | 4072 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4078 | 7 | — | 0090-elements-2.js |
| numberNodes | 4088 | 41 | — | 0090-elements-2.js |
| plainInto | 4130 | 14 | — | 0090-elements-2.js |
| groupText | 4150 | 14 | — | 0090-elements-2.js |
| mathWords | 4168 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4232 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4263 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4300 | 7 | — | 0090-elements-2.js |
| showResult | 4307 | 20 | — | 0090-elements-2.js |
| showReply | 4327 | 1 | — | 0090-elements-2.js |
| fitLines | 4330 | 33 | — | 0090-elements-2.js |
| isMathWord | 4366 | 1 | — | 0090-elements-2.js |
| mathResult | 4369 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4580 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4581 | 6 | — | 0090-elements-2.js |
| argNames | 4651 | 7 | — | 0090-elements-2.js |
| kindText | 4658 | 7 | — | 0090-elements-2.js |
| localMessage | 4667 | 16 | — | 0090-elements-2.js |
| sayable | 4691 | 1 | — | 0090-elements-2.js |
| POLE | 4692 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4693 | 1 | — | 0090-elements-2.js |
| typedCall | 4695 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4699 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4710 | 1 | — | 0100-giac-1.js |
| casKind | 4714 | 4 | — | 0100-giac-1.js |
| lateReply | 4718 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4720 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4731 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4732 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4742 | 7 | — | 0100-giac-1.js |
| casHint | 4750 | 13 | — | 0100-giac-1.js |
| casLoad | 4766 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4770 | 9 | — | 0100-giac-1.js |
| casFailText | 4781 | 1 | — | 0100-giac-1.js |
| casPlain | 4788 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4789 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4794 | 6 | — | 0100-giac-1.js |
| casChecks | 4803 | 1 | — | 0100-giac-1.js |
| casSame | 4804 | 1 | — | 0100-giac-1.js |
| casClose | 4804 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4805 | 1 | — | 0100-giac-1.js |
| casCheck | 4805 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4812 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4842 | 21 | — | 0100-giac-1.js |
| casAngled | 4868 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4874 | 12 | — | 0100-giac-1.js |
| casSigned | 4889 | 9 | — | 0100-giac-1.js |
| casTry | 4899 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5045 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5068 | 64 | — | 0100-giac-1.js |
| whyNone | 5133 | 6 | — | 0100-giac-1.js |
| topArgs | 5140 | 10 | — | 0100-giac-1.js |
| orderNote | 5152 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5155 | 1 | — | 0100-giac-1.js |
| engineForm | 5156 | 1 | — | 0100-giac-1.js |
| exactAgain | 5167 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5178 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5216 | 15 | — | 0100-giac-1.js |
| quantityName | 5231 | 1 | — | 0100-giac-1.js |
| dimText | 5233 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5245 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5250 | 25 | — | 0100-giac-1.js |
| showPreview | 5283 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5295 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5296 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5297 | 36 | — | 0100-giac-1.js |
| inchHint | 5336 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5347 | 1 | — | 0100-giac-1.js |
| symbolNote | 5350 | 21 | — | 0100-giac-1.js |
| inchNote | 5371 | 11 | — | 0100-giac-1.js |
| cutMessage | 5383 | 6 | — | 0100-giac-1.js |
| commit | 5407 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5423 | 3 | — | 0100-giac-1.js |
| commitWork | 5426 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5707 | 1 | — | 0100-giac-1.js |
| keptStale | 5708 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5710 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5714 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5724 | 12 | — | 0100-giac-1.js |
| keepLine | 5736 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5777 | 20 | — | 0100-giac-1.js |
| releaseKept | 5799 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5831 | 1 | — | 0100-giac-1.js |
| keptCut | 5838 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5889 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5914 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5942 | 16 | — | 0100-giac-1.js |
| definitionMade | 5958 | 26 | — | 0100-giac-1.js |
| setInput | 5984 | 12 | — | 0100-giac-1.js |
| hasAns | 6002 | 1 | — | 0110-giac-2.js |
| ansResolved | 6003 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6024 | 7 | — | 0110-giac-2.js |
| announce | 6056 | 7 | — | 0110-giac-2.js |
| formBoxes | 6089 | 1 | — | 0110-giac-2.js |
| cfRow | 6091 | 1 | — | 0110-giac-2.js |
| cfCol | 6092 | 1 | — | 0110-giac-2.js |
| cfOp | 6093 | 1 | — | 0110-giac-2.js |
| cfBig | 6094 | 1 | — | 0110-giac-2.js |
| cfT | 6095 | 1 | — | 0110-giac-2.js |
| cfLbl | 6096 | 1 | — | 0110-giac-2.js |
| textWidth | 6196 | 1 | — | 0110-giac-2.js |
| cfTeX | 6198 | 1 | — | 0110-giac-2.js |
| renderTeX | 6199 | 4 | — | 0110-giac-2.js |
| scanBox | 6207 | 11 | — | 0110-giac-2.js |
| boxText | 6219 | 5 | — | 0110-giac-2.js |
| asUnknown | 6227 | 5 | — | 0110-giac-2.js |
| formUnknown | 6235 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6237 | 9 | — | 0110-giac-2.js |
| formVar | 6247 | 5 | — | 0110-giac-2.js |
| formValue | 6252 | 10 | — | 0110-giac-2.js |
| eqNames | 6263 | 4 | — | 0110-giac-2.js |
| countEq | 6267 | 1 | — | 0110-giac-2.js |
| formProblems | 6269 | 36 | — | 0110-giac-2.js |
| formMissing | 6306 | 9 | — | 0110-giac-2.js |
| openForm | 6316 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6439 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6501 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6525 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6575 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6579 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6614 | 7 | — | 0110-giac-2.js |
| showCellPos | 6621 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6626 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6655 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6665 | 1 | — | 0110-giac-2.js |
| buildEquations | 6666 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6700 | 2 | — | 0110-giac-2.js |
| removeEquation | 6702 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6713 | 6 | — | 0110-giac-2.js |
| eqSide | 6720 | 5 | — | 0110-giac-2.js |
| solveExpr | 6725 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6739 | 4 | — | 0110-giac-2.js |
| closeForm | 6743 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6755 | 4 | — | 0110-giac-2.js |
| focusBox | 6762 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6771 | 11 | — | 0110-giac-2.js |
| formEnter | 6785 | 17 | — | 0110-giac-2.js |
| formChanged | 6802 | 68 | — | 0110-giac-2.js |
| revealResult | 6874 | 14 | — | 0110-giac-2.js |
| formInsert | 6889 | 17 | — | 0110-giac-2.js |
| formCalculate | 6906 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6939 | 8 | — | 0110-giac-2.js |
| formRestore | 6947 | 8 | — | 0110-giac-2.js |
| formRemember | 6956 | 19 | — | 0110-giac-2.js |
| keepDraft | 6978 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6983 | 5 | — | 0110-giac-2.js |
| formStep | 6989 | 14 | — | 0110-giac-2.js |
| formClear | 7003 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7014 | 23 | — | 0110-giac-2.js |
| matrixCells | 7038 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7048 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7061 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7078 | 11 | — | 0110-giac-2.js |
| pasteValue | 7091 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7099 | 10 | — | 0110-giac-2.js |
| pastedValues | 7110 | 12 | — | 0110-giac-2.js |
| pasteText | 7124 | 6 | — | 0110-giac-2.js |
| clipApi | 7133 | 1 | — | 0110-giac-2.js |
| clipShow | 7136 | 4 | — | 0110-giac-2.js |
| clipLook | 7140 | 8 | — | 0110-giac-2.js |
| clipPaste | 7148 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7161 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7228 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7237 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7266 | 27 | — | 0110-giac-2.js |
| parseBlock | 7293 | 17 | — | 0110-giac-2.js |
| formPaste | 7310 | 42 | — | 0110-giac-2.js |
| splitTop | 7354 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7365 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7408 | 9 | — | 0110-giac-2.js |
| hasX | 7423 | 1 | — | 0110-giac-2.js |
| r6 | 7424 | 1 | — | 0110-giac-2.js |
| eqVars | 7425 | 4 | — | 0110-giac-2.js |
| formGraphable | 7429 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7449 | 12 | — | 0110-giac-2.js |
| around | 7461 | 1 | — | 0110-giac-2.js |
| pairText | 7462 | 1 | — | 0110-giac-2.js |
| formGraph | 7463 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7547 | 11 | — | 0120-giac-3.js |
| plotSystem | 7559 | 15 | — | 0120-giac-3.js |
| matrixRows | 7585 | 15 | — | 0120-giac-3.js |
| graphRoute | 7600 | 39 | — | 0120-giac-3.js |
| graphOf | 7639 | 23 | — | 0120-giac-3.js |
| graphLabel | 7663 | 2 | — | 0120-giac-3.js |
| plottable | 7670 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7679 | 1 | — | 0120-giac-3.js |
| beforeClose | 7681 | 4 | — | 0120-giac-3.js |
| selectBox | 7687 | 17 | — | 0120-giac-3.js |
| firstPart | 7706 | 1 | — | 0120-giac-3.js |
| referenceParts | 7720 | 1 | — | 0120-giac-3.js |
| referenceText | 7721 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7722 | 1 | — | 0120-giac-3.js |
| lineRefs | 7724 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7725 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7752 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7773 | 22 | — | 0120-giac-3.js |
| putAns | 7799 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7810 | 1 | — | 0120-giac-3.js |
| isOwnName | 7821 | 1 | — | 0120-giac-3.js |
| ansApart | 7822 | 1 | — | 0120-giac-3.js |
| ansFixed | 7823 | 12 | — | 0120-giac-3.js |
| ansNot | 7835 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7849 | 1 | — | 0120-giac-3.js |
| hasConstant | 7882 | 4 | — | 0120-giac-3.js |
| rowValue | 7887 | 9 | — | 0120-giac-3.js |
| insertText | 7899 | 1 | — | 0120-giac-3.js |
| wrapValue | 7900 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7903 | 7 | — | 0120-giac-3.js |
| roundHowText | 7911 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7917 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7923 | 1 | — | 0120-giac-3.js |
| sureZeros | 7928 | 5 | — | 0120-giac-3.js |
| farFrom | 7934 | 8 | — | 0120-giac-3.js |
| halfUlp | 7943 | 1 | — | 0120-giac-3.js |
| keptValue | 7951 | 8 | — | 0120-giac-3.js |
| applyUnc | 7961 | 1 | — | 0120-giac-3.js |
| settlePM | 7966 | 1 | — | 0120-giac-3.js |
| settleUnc | 7971 | 23 | — | 0120-giac-3.js |
| pmRight | 8011 | 1 | — | 0120-giac-3.js |
| lossKind | 8012 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8027 | 1 | — | 0120-giac-3.js |
| lossFound | 8031 | 18 | — | 0120-giac-3.js |
| settleLoss | 8051 | 35 | — | 0120-giac-3.js |
| lossPreview | 8088 | 6 | — | 0120-giac-3.js |
| decParts | 8096 | 1 | — | 0120-giac-3.js |
| sigDigits | 8098 | 1 | — | 0120-giac-3.js |
| roundSig | 8100 | 1 | — | 0120-giac-3.js |
| decAgree | 8102 | 1 | — | 0120-giac-3.js |
| curPrecision | 8104 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8108 | 1 | — | 0120-giac-3.js |
| ansBack | 8124 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8142 | 1 | — | 0120-giac-3.js |
| bigGet | 8148 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8151 | 1 | — | 0120-giac-3.js |
| bigTried | 8152 | 1 | — | 0120-giac-3.js |
| hpGet | 8153 | 1 | — | 0120-giac-3.js |
| selUnc | 8157 | 5 | — | 0120-giac-3.js |
| lineUsable | 8163 | 1 | — | 0120-giac-3.js |
| refApprox | 8165 | 7 | — | 0120-giac-3.js |
| refineRefs | 8176 | 36 | — | 0120-giac-3.js |
| askExact | 8218 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8226 | 10 | — | 0120-giac-3.js |
| knowSure | 8238 | 26 | — | 0120-giac-3.js |
| sureRefs | 8265 | 6 | — | 0120-giac-3.js |
| lineAgain | 8276 | 1 | — | 0120-giac-3.js |
| ungrouped | 8277 | 1 | — | 0120-giac-3.js |
| bigExact | 8278 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8319 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8331 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8337 | 4 | — | 0120-giac-3.js |
| insertResult | 8342 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8380 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8389 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8391 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8397 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8398 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8406 | 1 | — | 0120-giac-3.js |
| renderHistory | 8414 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8453 | 4 | — | 0120-giac-3.js |
| drawOlder | 8457 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8472 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8476 | 12 | — | 0120-giac-3.js |
| historyItem | 8489 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8552 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8578 | 16 | — | 0120-giac-3.js |
| oneItems | 8601 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8602 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8603 | 11 | — | 0120-giac-3.js |
| oneLines | 8614 | 14 | — | 0120-giac-3.js |
| edgeFade | 8630 | 6 | — | 0120-giac-3.js |
| fadeSel | 8640 | 1 | — | 0120-giac-3.js |
| fadesIn | 8641 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8654 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8666 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8697 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8749 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8750 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8758 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8793 | 1 | — | 0120-giac-3.js |
| historyMenu | 8794 | 93 | — | 0120-giac-3.js |
| functionOfX | 8890 | 8 | — | 0120-giac-3.js |
| outerParens | 8899 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8918 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8977 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8987 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8997 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9010 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9014 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9026 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9028 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9041 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9044 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9064 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9070 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9071 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9078 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9108 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9109 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9113 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9131 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9249 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9296 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9487 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9549 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9584 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9605 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10719 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10733 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10736 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10742 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10743 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10760 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10764 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10765 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10777 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10787 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10849 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10889 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11019 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11061 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11068 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11069 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11081 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11082 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11083 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11084 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11090 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11116 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11127 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11141 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11207 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11249 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11258 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11267 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11276 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11286 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11300 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11316 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11321 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11333 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11334 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11336 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11339 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11345 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11358 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11359 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11361 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11368 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11386 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11397 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11402 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11416 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11432 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11439 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11447 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11448 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11497 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11499 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11543 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11561 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11569 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11590 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11591 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11604 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11620 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11654 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11668 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11675 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11676 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11688 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11693 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11853 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11863 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11881 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11890 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11911 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11917 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11938 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11944 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11954 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11969 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12001 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12006 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12045 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12075 | 4 | — | 0150-a-line-of-the.js |
| layers | 12079 | 17 | — | 0150-a-line-of-the.js |
| panel | 12098 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12143 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12218 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12226 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12247 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12252 | 14 | — | 0160-examples.js |
| runStarter | 12266 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12276 | 1 | — | 0160-examples.js |
| useExample | 12418 | 5 | — | 0160-examples.js |
| openExamples | 12423 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12457 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12497 | 7 | — | 0170-catalogs.js |
| catName | 12541 | 1 | — | 0170-catalogs.js |
| openCatalog | 12694 | 73 | — | 0170-catalogs.js |
| localName | 12772 | 8 | — | 0170-catalogs.js |
| catalogRow | 12780 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12821 | 11 | — | 0170-catalogs.js |
| useItem | 12832 | 5 | — | 0170-catalogs.js |
| unitText | 12874 | 5 | — | 0170-catalogs.js |
| loadSugData | 12879 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12886 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12914 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12930 | 15 | — | 0170-catalogs.js |
| unitsIn | 12947 | 14 | — | 0170-catalogs.js |
| unitNote | 12961 | 1 | — | 0170-catalogs.js |
| conversionChips | 12999 | 13 | — | 0170-catalogs.js |
| nameChips | 13014 | 40 | — | 0170-catalogs.js |
| unitCategory | 13055 | 4 | — | 0170-catalogs.js |
| showSuggest | 13059 | 11 | — | 0170-catalogs.js |
| applySuggest | 13071 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13092 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13134 | 62 | — | 0170-catalogs.js |
| argContext | 13202 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13220 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13257 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13285 | 1 | — | 0180-plot.js |
| topParts | 13287 | 12 | — | 0180-plot.js |
| topEquals | 13300 | 9 | — | 0180-plot.js |
| polarText | 13310 | 1 | — | 0180-plot.js |
| lineItems | 13312 | 28 | — | 0180-plot.js |
| equal2dKey | 13344 | 1 | — | 0180-plot.js |
| equal2dFor | 13345 | 9 | — | 0180-plot.js |
| plotItems | 13354 | 7 | — | 0180-plot.js |
| itemDefines | 13364 | 1 | — | 0180-plot.js |
| boxKind | 13379 | 1 | — | 0180-plot.js |
| tRange | 13381 | 1 | — | 0180-plot.js |
| sampleCurve | 13383 | 28 | — | 0180-plot.js |
| marchCells | 13413 | 48 | — | 0180-plot.js |
| gridAxis | 13461 | 1 | — | 0180-plot.js |
| computeImplicit | 13463 | 50 | — | 0180-plot.js |
| implicitWindow | 13514 | 8 | — | 0180-plot.js |
| shownExpr | 13525 | 1 | — | 0180-plot.js |
| setItems | 13526 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13566 | 1 | — | 0190-sliders.js |
| fkLetters | 13569 | 4 | — | 0190-sliders.js |
| sliderLetters | 13573 | 10 | — | 0190-sliders.js |
| withSliders | 13584 | 4 | — | 0190-sliders.js |
| sliderOf | 13591 | 9 | — | 0190-sliders.js |
| sliderSet | 13600 | 5 | — | 0190-sliders.js |
| sliderValues | 13605 | 5 | — | 0190-sliders.js |
| sliderShown | 13610 | 1 | — | 0190-sliders.js |
| sliderBox | 13613 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13741 | 22 | — | 0190-sliders.js |
| sliderGif | 13765 | 39 | — | 0190-sliders.js |
| frameWithBand | 13805 | 12 | — | 0190-sliders.js |
| closedCurve | 13819 | 6 | — | 0190-sliders.js |
| selfCrossings | 13831 | 35 | — | 0190-sliders.js |
| crossesItself | 13866 | 38 | — | 0190-sliders.js |
| polarCover | 13913 | 40 | — | 0190-sliders.js |
| overlapShare | 13953 | 38 | — | 0190-sliders.js |
| polarAreaParts | 13993 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14024 | 1 | — | 0190-sliders.js |
| curveValue | 14025 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14043 | 23 | — | 0190-sliders.js |
| computeCurves | 14066 | 12 | — | 0190-sliders.js |
| curvesBox | 14079 | 8 | — | 0190-sliders.js |
| drawCurves | 14087 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14107 | 10 | — | 0190-sliders.js |
| openPlot | 14117 | 212 | — | 0190-sliders.js |
| openPlotWith | 14337 | 30 | — | 0190-sliders.js |
| askEngine | 14372 | 4 | — | 0190-sliders.js |
| askNumber | 14381 | 4 | — | 0190-sliders.js |
| askText | 14387 | 1 | — | 0190-sliders.js |
| withoutC | 14391 | 8 | — | 0190-sliders.js |
| applyPending | 14400 | 45 | — | 0190-sliders.js |
| compute | 14445 | 98 | — | 0190-sliders.js |
| autoView | 14543 | 50 | — | 0190-sliders.js |
| ctlRoom | 14594 | 4 | — | 0190-sliders.js |
| withoutRoom | 14599 | 5 | — | 0190-sliders.js |
| gifRoom | 14605 | 5 | — | 0190-sliders.js |
| niceStep | 14610 | 6 | — | 0190-sliders.js |
| fmt | 14617 | 7 | — | 0190-sliders.js |
| gridValues | 14626 | 8 | — | 0190-sliders.js |
| viewOk | 14635 | 4 | — | 0190-sliders.js |
| draw | 14639 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14750 | 27 | — | 0190-sliders.js |
| shortValue | 14779 | 10 | — | 0190-sliders.js |
| zoom | 14789 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14820 | 134 | — | 0190-sliders.js |
| showPoint | 14954 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14980 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15028 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15029 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15034 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15050 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15054 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15055 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15070 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15099 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15109 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15130 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15193 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15204 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15215 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15225 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15251 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15267 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15288 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15295 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15302 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15321 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15341 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15354 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15383 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15388 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15411 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15431 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15454 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15460 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15467 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15486 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15517 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15529 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15542 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15544 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15549 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15555 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15556 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15558 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15559 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15566 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15577 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15605 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15673 | 62 | — | 0230-area.js |
| syncAreaBox | 15736 | 8 | — | 0230-area.js |
| setAreaOpen | 15746 | 11 | — | 0230-area.js |
| revToggled | 15759 | 11 | — | 0230-area.js |
| revFailed | 15778 | 6 | — | 0230-area.js |
| revLit | 15784 | 1 | — | 0230-area.js |
| revTo3d | 15785 | 25 | — | 0230-area.js |
| revHint | 15812 | 13 | — | 0230-area.js |
| revReady | 15827 | 7 | — | 0230-area.js |
| buildShapes | 15838 | 27 | — | 0230-area.js |
| buildShapes2d | 15865 | 1 | — | 0230-area.js |
| drawShape2d | 15868 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15880 | 23 | — | 0230-area.js |
| areaG | 15903 | 1 | — | 0230-area.js |
| areaTyped | 15907 | 1 | — | 0230-area.js |
| areaPairChanged | 15908 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15980 | 16 | — | 0230-area.js |
| findCrossings | 16000 | 35 | — | 0230-area.js |
| crossingsOver | 16038 | 12 | — | 0230-area.js |
| niceNumber | 16052 | 14 | — | 0230-area.js |
| short | 16066 | 1 | — | 0230-area.js |
| splitRoots | 16068 | 8 | — | 0230-area.js |
| computeArea | 16079 | 11 | — | 0230-area.js |
| areaNotDrawn | 16091 | 10 | — | 0230-area.js |
| areaKey | 16102 | 4 | — | 0230-area.js |
| showAreaMode | 16106 | 7 | — | 0230-area.js |
| setAreaMode | 16113 | 11 | — | 0230-area.js |
| revealArea | 16125 | 9 | — | 0230-area.js |
| computeAreaOnly | 16135 | 75 | — | 0230-area.js |
| seriesY | 16212 | 11 | — | 0230-area.js |
| drawArea | 16223 | 88 | — | 0230-area.js |
| fmtK | 16312 | 5 | — | 0230-area.js |
| revState | 16318 | 4 | — | 0230-area.js |
| revUndoable | 16322 | 12 | — | 0230-area.js |
| revRestore | 16334 | 7 | — | 0230-area.js |
| revOpen | 16342 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16361 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16362 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16364 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16369 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16381 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16384 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16399 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16433 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16440 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16448 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16469 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16479 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16483 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16538 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16540 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16678 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16705 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16788 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16934 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16966 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16979 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16995 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16996 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16998 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17010 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17023 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17030 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17034 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17045 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17251 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17268 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17433 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17451 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17454 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17478 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17498 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17505 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17530 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17543 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17609 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17722 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17757 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17770 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17800 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17822 | 1 | — | 0260-volume.js |
| shapeTo3d | 17824 | 7 | — | 0260-volume.js |
| buildVolume3d | 17831 | 143 | — | 0260-volume.js |
| volumeAuto | 17976 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17988 | 6 | — | 0260-volume.js |
| drawSphere | 17996 | 26 | — | 0260-volume.js |
| clearVolume | 18023 | 8 | — | 0260-volume.js |
| setVolumeShade | 18033 | 15 | — | 0260-volume.js |
| solidNow | 18056 | 7 | — | 0260-volume.js |
| showSolidValues | 18063 | 17 | — | 0260-volume.js |
| solidRefresh | 18081 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18086 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18093 | 30 | — | 0260-volume.js |
| volumeSetup | 18124 | 10 | — | 0260-volume.js |
| realRegion | 18144 | 10 | — | 0260-volume.js |
| findRealRegion | 18154 | 58 | — | 0260-volume.js |
| signChanges | 18213 | 9 | — | 0260-volume.js |
| polar | 18222 | 1 | — | 0260-volume.js |
| regionExpr | 18225 | 6 | — | 0260-volume.js |
| regionNumeric | 18233 | 10 | — | 0260-volume.js |
| regionDigits | 18244 | 1 | — | 0260-volume.js |
| regionExact | 18250 | 1 | — | 0260-volume.js |
| regionIntegral | 18253 | 9 | — | 0260-volume.js |
| aboutValue | 18263 | 1 | — | 0260-volume.js |
| computeVolume | 18266 | 32 | — | 0260-volume.js |
| encOffer | 18301 | 9 | — | 0260-volume.js |
| computeSurface | 18312 | 64 | — | 0260-volume.js |
| encD | 18399 | 1 | — | 0260-volume.js |
| encGrid | 18401 | 5 | — | 0260-volume.js |
| encParts | 18407 | 22 | — | 0260-volume.js |
| encEdge | 18431 | 14 | — | 0260-volume.js |
| nearSimples | 18446 | 12 | — | 0260-volume.js |
| nearSimple | 18458 | 1 | — | 0260-volume.js |
| shiftSq | 18460 | 1 | — | 0260-volume.js |
| encValues | 18462 | 1 | — | 0260-volume.js |
| encRound | 18464 | 39 | — | 0260-volume.js |
| encRect | 18505 | 33 | — | 0260-volume.js |
| encSum | 18540 | 28 | — | 0260-volume.js |
| encNumeric | 18570 | 6 | — | 0260-volume.js |
| encText | 18577 | 12 | — | 0260-volume.js |
| encExpr | 18591 | 13 | — | 0260-volume.js |
| encIntegral | 18606 | 20 | — | 0260-volume.js |
| encRegion | 18629 | 34 | — | 0260-volume.js |
| computeEnclosed | 18664 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18754 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18755 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18768 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18780 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18801 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18803 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18903 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18976 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18993 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18993 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18995 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19002 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19017 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19025 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19031 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19065 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19075 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19087 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19171 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19177 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19186 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19265 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19267 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19276 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19301 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19332 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19398 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19418 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19431 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19442 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19443 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19449 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19507 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19508 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19508 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19509 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19510 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19511 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19512 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19549 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19563 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19564 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19570 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19594 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19603 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19638 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19645 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19648 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19655 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19673 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19677 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19703 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19710 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19715 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19716 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 19904 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19917 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19967 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19975 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19991 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20025 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20043 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20044 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20051 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20057 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20069 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20074 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20089 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20108 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20129 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20179 | 10 | — | 0290-3d-plot-1.js |
| labText | 20190 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20193 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20194 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20205 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20220 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20225 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20244 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20259 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20288 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20290 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20292 | 1 | — | 0290-3d-plot-1.js |
| digits | 20294 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20304 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20308 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20315 | 29 | — | 0290-3d-plot-1.js |
| digText | 20345 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20354 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20356 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20358 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20362 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20374 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20454 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20463 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20479 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20486 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20659 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20686 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20715 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20736 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20748 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20761 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20774 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20832 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20835 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20864 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20942 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20973 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21014 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21059 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21066 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21072 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21081 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21086 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21092 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21093 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21094 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21098 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21099 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21100 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21108 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21160 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21184 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21241 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21271 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21304 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21328 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21335 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21394 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21401 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21612 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21631 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21674 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21677 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21678 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21680 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21684 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21690 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21805 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21854 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21874 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22009 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22022 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22079 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22200 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22365 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22408 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22609 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22630 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22632 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22643 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22662 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22693 | 1 | — | 0310-3d-plot-3.js |
| pp | 22695 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22698 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22705 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22715 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22722 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22760 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22800 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22808 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22815 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22845 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22847 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22854 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22871 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22885 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22960 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23075 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23145 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23174 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23227 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23252 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23311 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23323 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23575 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23579 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24366 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24379 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24400 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24431 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24651 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24652 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24654 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24663 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24664 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24666 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24669 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24670 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24676 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24687 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24688 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24701 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24734 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24748 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24768 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24791 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24815 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24836 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24851 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24871 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24897 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24908 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24932 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24945 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24971 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25508 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25514 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25516 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25535 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25593 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25597 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25603 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25611 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25623 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25829 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25832 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25835 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25836 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25837 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25863 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25870 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25882 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25891 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25911 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25934 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25940 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25944 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25963 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26001 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26045 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26079 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26081 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26082 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26088 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26090 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26102 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26115 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26127 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26138 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26157 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26170 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26192 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26199 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26211 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26216 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26261 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26289 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26304 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26341 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26409 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26629 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26654 | 14 | — | 0380-user-definitions.js |
| noteNames | 26669 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26688 | 8 | — | 0380-user-definitions.js |
| noArgument | 26697 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26698 | 27 | — | 0380-user-definitions.js |
| renameDef | 26729 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26740 | 5 | — | 0380-user-definitions.js |
| defsNow | 26746 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26752 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26768 | 1 | — | 0380-user-definitions.js |
| openDefs | 26769 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 26924 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26932 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26951 | 9 | — | 0390-exchange-rates.js |
| openRates | 26960 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26994 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27004 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27005 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27014 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27025 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27035 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27079 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27100 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27112 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27125 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27138 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27139 | 28 | — | 0400-history-search-selection.js |
| selKey | 27172 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27173 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27197 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27222 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27230 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27259 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27267 | 12 | — | 0400-history-search-selection.js |
| selMore | 27279 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27352 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27357 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27369 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27370 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27386 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27395 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27421 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27447 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27461 | 7 | — | 0410-memory-keys.js |
| showMemory | 27468 | 10 | — | 0410-memory-keys.js |
| memOp | 27484 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27502 | 3 | — | 0410-memory-keys.js |
| memAdd | 27507 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27576 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27590 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27595 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27612 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27622 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27628 | 5 | — | 0420-what-is-new.js |
| closeNews | 27635 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27636 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27692 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27715 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27716 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27719 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27730 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27732 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27761 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27771 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27776 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27785 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27835 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27837 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27853 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27862 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27871 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27889 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27911 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27929 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27938 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27955 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27958 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27964 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27973 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27983 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27994 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28018 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28039 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28040 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28054 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28066 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28081 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28185 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28192 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28220 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28226 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28235 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28242 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28249 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28251 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28257 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28262 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28267 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28268 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28269 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28278 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28283 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28294 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28301 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28325 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28328 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28345 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28376 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28383 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28386 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28389 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28393 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28404 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28423 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28642 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28660 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28662 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28670 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28673 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28682 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28689 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28696 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28724 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28725 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28729 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28741 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28755 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28817 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28850 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28938 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28951 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28984 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29048 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29050 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29088 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29095 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29097 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29098 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29100 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29100 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29102 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29104 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29107 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29111 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29111 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29113 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29114 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29115 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29117 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29119 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29132 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29136 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29137 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29141 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29200 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29210 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29220 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29318 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29392 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29441 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29515 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29555 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29561 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29619 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29626 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29628 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29648 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29649 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29650 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29652 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29655 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29656 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29702 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29717 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29721 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29727 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29733 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29779 | 1 | — | 0450-conversion.js |
| fuelFrom | 29780 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29783 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29802 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29804 | 5 | — | 0460-statistics-1.js |
| statNum | 29810 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29825 | 5 | — | 0460-statistics-1.js |
| statVal | 29834 | 4 | — | 0460-statistics-1.js |
| statPlain | 29846 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29857 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29869 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29881 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29894 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29901 | 4 | — | 0460-statistics-1.js |
| statMedian | 29911 | 1 | — | 0460-statistics-1.js |
| statSum | 29915 | 5 | — | 0460-statistics-1.js |
| statOne | 29921 | 17 | — | 0460-statistics-1.js |
| allSame | 29941 | 1 | — | 0460-statistics-1.js |
| statLine | 29944 | 17 | — | 0460-statistics-1.js |
| statR2 | 29963 | 10 | — | 0460-statistics-1.js |
| statModels | 29974 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30091 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30104 | 21 | — | 0460-statistics-1.js |
| slipKey | 30153 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30155 | 155 | — | 0460-statistics-1.js |
| importDecode | 30325 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30342 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30363 | 7 | — | 0460-statistics-1.js |
| importParse | 30371 | 33 | — | 0460-statistics-1.js |
| importFailText | 30404 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30415 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30430 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30505 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30529 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30535 | 2 | — | 0460-statistics-1.js |
| noteWord | 30539 | 1 | — | 0460-statistics-1.js |
| noteUses | 30541 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30555 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31229 | 9 | — | 0460-statistics-1.js |
| DISTS | 31239 | 7 | — | 0460-statistics-1.js |
| distCheck | 31248 | 7 | — | 0460-statistics-1.js |
| distPdf | 31256 | 14 | — | 0460-statistics-1.js |
| distMoments | 31291 | 7 | — | 0470-statistics-2.js |
| distRange | 31298 | 8 | — | 0470-statistics-2.js |
| distExpr | 31312 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31329 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31372 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31400 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31416 | 8 | — | 0470-statistics-2.js |
| tickNum | 31424 | 1 | — | 0470-statistics-2.js |
| binStep | 31428 | 10 | — | 0470-statistics-2.js |
| statPoly | 31439 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31460 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31462 | 1 | — | 0470-statistics-2.js |
| statsNow | 31468 | 1 | — | 0470-statistics-2.js |
| statsWith | 31475 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31487 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31510 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31524 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32266 | 5 | — | 0470-statistics-2.js |
| convertPane | 32273 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32280 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32704 | 1 | — | 0480-tools-1.js |
| toolMatches | 32705 | 6 | — | 0480-tools-1.js |
| toolTexts | 32716 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32729 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32738 | 4 | — | 0480-tools-1.js |
| toolMoment | 32747 | 1 | — | 0480-tools-1.js |
| toolCopy | 32748 | 1 | — | 0480-tools-1.js |
| toolKeep | 32749 | 1 | — | 0480-tools-1.js |
| toolMemo | 32751 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32752 | 1 | — | 0480-tools-1.js |
| itApi | 32753 | 8 | — | 0480-tools-1.js |
| loadCAD | 32762 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32768 | 4 | — | 0480-tools-1.js |
| cadApi | 32772 | 12 | — | 0480-tools-1.js |
| openCAD | 32784 | 4 | — | 0480-tools-1.js |
| pickCad | 32790 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32815 | 8 | — | 0480-tools-1.js |
| cadArrived | 32823 | 26 | — | 0480-tools-1.js |
| loadAR | 32850 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32853 | 4 | — | 0480-tools-1.js |
| arApi | 32859 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32866 | 3 | — | 0480-tools-1.js |
| loadTech | 32872 | 4 | — | 0480-tools-1.js |
| jsonOf | 32876 | 1 | — | 0480-tools-1.js |
| techApi | 32877 | 23 | — | 0480-tools-1.js |
| openTech | 32900 | 3 | — | 0480-tools-1.js |
| openToolLine | 32904 | 1 | — | 0480-tools-1.js |
| itKindOf | 32909 | 15 | — | 0480-tools-1.js |
| itWork | 32924 | 4 | — | 0480-tools-1.js |
| itPreview | 32929 | 8 | — | 0480-tools-1.js |
| itCommit | 32938 | 11 | — | 0480-tools-1.js |
| updateItBand | 32952 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32968 | 3 | — | 0480-tools-1.js |
| useTool | 32971 | 11 | — | 0480-tools-1.js |
| toolRow | 32982 | 5 | — | 0480-tools-1.js |
| openTools | 32987 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33053 | 2 | — | 0480-tools-1.js |
| PV | 33056 | 23 | — | 0480-tools-1.js |
| PHYS | 33081 | 144 | — | 0480-tools-1.js |
| sigDigits | 33226 | 8 | — | 0480-tools-1.js |
| sigRound | 33236 | 13 | — | 0480-tools-1.js |
| unitShow | 33250 | 1 | — | 0480-tools-1.js |
| supNum | 33251 | 1 | — | 0480-tools-1.js |
| unitDim | 33254 | 8 | — | 0480-tools-1.js |
| closedExpr | 33265 | 1 | — | 0480-tools-1.js |
| physValue | 33266 | 16 | — | 0480-tools-1.js |
| physParse | 33283 | 6 | — | 0480-tools-1.js |
| physSolve | 33290 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33332 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33527 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33528 | 1 | — | 0480-tools-1.js |
| prRng | 33531 | 5 | — | 0480-tools-1.js |
| prGcd | 33536 | 1 | — | 0480-tools-1.js |
| prQ | 33537 | 1 | — | 0480-tools-1.js |
| prQtext | 33538 | 1 | — | 0480-tools-1.js |
| prPoly | 33541 | 9 | — | 0480-tools-1.js |
| prMake | 33551 | 75 | — | 0480-tools-1.js |
| prSteps | 33627 | 1 | — | 0480-tools-1.js |
| prAsk | 33628 | 6 | — | 0480-tools-1.js |
| prAnswer | 33635 | 8 | — | 0480-tools-1.js |
| prParts | 33644 | 7 | — | 0480-tools-1.js |
| prJudge | 33652 | 23 | — | 0480-tools-1.js |
| prHint | 33676 | 11 | — | 0480-tools-1.js |
| prRedo | 33687 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33688 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33689 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33693 | 2 | — | 0480-tools-1.js |
| prIsIT | 33695 | 1 | — | 0480-tools-1.js |
| prSub | 33696 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33697 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33698 | 76 | — | 0480-tools-1.js |
| prAskIT | 33774 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33800 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33812 | 18 | — | 0480-tools-1.js |
| prHintIT | 33831 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33859 | 32 | — | 0480-tools-1.js |
| itGoName | 34007 | 6 | — | 0490-tools-2.js |
| itGo | 34013 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34018 | 23 | — | 0490-tools-2.js |
| openITIndex | 34041 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34055 | 13 | — | 0490-tools-2.js |
| prPrint | 34068 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34078 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34188 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34272 | 1 | — | 0490-tools-2.js |
| cardOf | 34281 | 1 | — | 0490-tools-2.js |
| levelName | 34282 | 1 | — | 0490-tools-2.js |
| openLearn | 34283 | 30 | — | 0490-tools-2.js |
| cardGraph | 34314 | 37 | — | 0490-tools-2.js |
| cardExample | 34355 | 18 | — | 0490-tools-2.js |
| cardSection | 34373 | 1 | — | 0490-tools-2.js |
| symLearned | 34390 | 1 | — | 0490-tools-2.js |
| symDictInto | 34391 | 26 | — | 0490-tools-2.js |
| symExample | 34421 | 7 | — | 0490-tools-2.js |
| symSlider | 34429 | 28 | — | 0490-tools-2.js |
| openSymCard | 34458 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34485 | 33 | — | 0490-tools-2.js |
| openCard | 34519 | 34 | — | 0490-tools-2.js |
| autoArgs | 34554 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34564 | 27 | — | 0490-tools-2.js |
| keyWhere | 34595 | 8 | — | 0490-tools-2.js |
| howShown | 34603 | 1 | — | 0490-tools-2.js |
| howGo | 34604 | 1 | — | 0490-tools-2.js |
| howRow | 34605 | 9 | — | 0490-tools-2.js |
| cardForLine | 34615 | 24 | — | 0490-tools-2.js |
| cardKeys | 34640 | 1 | — | 0490-tools-2.js |
| cardHow | 34645 | 7 | — | 0490-tools-2.js |
| lsE | 34653 | 1 | — | 0490-tools-2.js |
| lsS | 34654 | 1 | — | 0490-tools-2.js |
| ownText | 34656 | 1 | — | 0490-tools-2.js |
| lessonFill | 34667 | 10 | — | 0490-tools-2.js |
| prHow | 34679 | 1 | — | 0490-tools-2.js |
| unitSheet | 34682 | 10 | — | 0490-tools-2.js |
| newestLine | 34695 | 1 | — | 0490-tools-2.js |
| openToolId | 34696 | 1 | — | 0490-tools-2.js |
| open3dTry | 34697 | 7 | — | 0490-tools-2.js |
| needLine | 34704 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34705 | 36 | — | 0490-tools-2.js |
| openAppCard | 34741 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34760 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34765 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34773 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34785 | 8 | — | 0500-lists.js |
| openLists | 34793 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34803 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34870 | 2 | — | 0510-result-actions.js |
| copyActs | 34872 | 1 | — | 0510-result-actions.js |
| valueSheet | 34873 | 6 | — | 0510-result-actions.js |
| resultSheet | 34887 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34900 | 7 | — | 0510-result-actions.js |
| keepResult | 34914 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35088 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35296 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35338 | 1 | — | 0520-settings.js |
| updateChips | 35339 | 12 | — | 0520-settings.js |
| fitBar | 35359 | 6 | — | 0520-settings.js |
| fitEntry | 35379 | 15 | — | 0520-settings.js |
| fieldInSight | 35395 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35405 | 10 | — | 0520-settings.js |
| precisionOther | 35416 | 6 | — | 0520-settings.js |
| cycle | 35422 | 7 | — | 0520-settings.js |
| quickNow | 35433 | 1 | — | 0520-settings.js |
| quickSheet | 35434 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35456 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35478 | 5 | — | 0530-about.js |
| shareApp | 35484 | 6 | — | 0530-about.js |
| sendFeedback | 35492 | 9 | — | 0530-about.js |
| openAbout | 35501 | 51 | — | 0530-about.js |
| loadLicenses | 35553 | 10 | — | 0530-about.js |
| openLicenses | 35563 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35593 | 1 | — | 0540-pro.js |
| proPrompt | 35599 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35636 | 5 | — | 0540-pro.js |
| openTerms | 35644 | 1 | — | 0540-pro.js |
| cautionLine | 35650 | 4 | — | 0540-pro.js |
| joinSentences | 35655 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35660 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35672 | 1 | — | 0540-pro.js |
| PRO_LINE | 35674 | 24 | — | 0540-pro.js |
| PRO_INFO | 35699 | 32 | — | 0540-pro.js |
| proFeatures | 35735 | 7 | — | 0540-pro.js |
| proIco | 35765 | 6 | — | 0540-pro.js |
| freeFeatures | 35772 | 6 | — | 0540-pro.js |
| openPro | 35778 | 7 | — | 0540-pro.js |
| proStrip | 35789 | 18 | — | 0540-pro.js |
| fillPro | 35807 | 78 | — | 0540-pro.js |
| buyPro | 35885 | 4 | — | 0540-pro.js |
| restorePro | 35889 | 5 | — | 0540-pro.js |
| proChanged | 35895 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35911 | 30 | — | 0550-export.js |
| plainNumber | 35946 | 4 | — | 0550-export.js |
| clearHistImport | 35958 | 4 | histImport | 0550-export.js |
| importHistory | 35962 | 6 | histImport | 0550-export.js |
| csvContext | 35983 | 6 | — | 0550-export.js |
| readContext | 35989 | 13 | — | 0550-export.js |
| mapSnapshot | 36002 | 1 | — | 0550-export.js |
| fitFormOk | 36007 | 1 | — | 0550-export.js |
| histArith | 36008 | 1 | — | 0550-export.js |
| histValueOk | 36009 | 1 | — | 0550-export.js |
| saysExact | 36012 | 1 | — | 0550-export.js |
| keptValueOk | 36013 | 1 | — | 0550-export.js |
| histDec | 36021 | 1 | — | 0550-export.js |
| histKindCell | 36029 | 1 | — | 0550-export.js |
| histValueCell | 36037 | 1 | — | 0550-export.js |
| histSolFits | 36040 | 9 | — | 0550-export.js |
| histValueFits | 36052 | 21 | — | 0550-export.js |
| histToolFromFile | 36077 | 15 | — | 0550-export.js |
| exprForm | 36096 | 1 | — | 0550-export.js |
| histKeyExpr | 36097 | 1 | — | 0550-export.js |
| histFromComma | 36099 | 7 | — | 0550-export.js |
| histFromFile | 36110 | 6 | — | 0550-export.js |
| histExprFromFile | 36119 | 4 | — | 0550-export.js |
| histMinute | 36125 | 1 | — | 0550-export.js |
| histFileSame | 36138 | 23 | — | 0550-export.js |
| histAnswerKey | 36164 | 6 | — | 0550-export.js |
| histSameLine | 36173 | 2 | — | 0550-export.js |
| renumberRead | 36179 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36194 | 6 | — | 0550-export.js |
| parseHistoryFile | 36201 | 94 | — | 0550-export.js |
| histCsvKey | 36320 | 1 | — | 0550-export.js |
| readHistoryFile | 36329 | 85 | histPinned | 0550-export.js |
| historyFileText | 36418 | 1 | — | 0550-export.js |
| exportHistory | 36421 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36452 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36457 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36465 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36475 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36481 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36490 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36508 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36538 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36561 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36568 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36604 | 7 | — | 0570-back-pause.js |
| resetKeys | 36615 | 5 | — | 0570-back-pause.js |
| resetSheet | 36620 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36645 | 12 | — | 0570-back-pause.js |
| undoReady | 36659 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36663 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36665 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36668 | 7 | — | 0570-back-pause.js |
| resetAll | 36675 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36705 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36714 | 23 | — | 0570-back-pause.js |
| defsOf | 36737 | 1 | — | 0570-back-pause.js |
| namesGone | 36739 | 10 | — | 0570-back-pause.js |
| putBackLater | 36752 | 7 | — | 0570-back-pause.js |
| lostSheet | 36761 | 10 | — | 0570-back-pause.js |
| resetUndo | 36771 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36832 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36841 | 4 | — | 0570-back-pause.js |
| plainObj | 36845 | 1 | — | 0570-back-pause.js |
| keptInner | 36847 | 1 | — | 0570-back-pause.js |
| nameOk | 36849 | 1 | — | 0570-back-pause.js |
| textOk | 36850 | 1 | — | 0570-back-pause.js |
| defVarOk | 36851 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36852 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36855 | 2 | — | 0570-back-pause.js |
| backupValue | 36858 | 57 | — | 0570-back-pause.js |
| backupCheck | 36918 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36967 | 4 | — | 0570-back-pause.js |
| utf8Size | 36992 | 10 | — | 0570-back-pause.js |
| megabytes | 37002 | 1 | — | 0570-back-pause.js |
| groupedInt | 37003 | 1 | — | 0570-back-pause.js |
| backupOver | 37005 | 35 | — | 0570-back-pause.js |
| backupData | 37041 | 24 | — | 0570-back-pause.js |
| backupExport | 37065 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37102 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37116 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37134 | 13 | — | 0570-back-pause.js |
| backupArrived | 37148 | 7 | — | 0570-back-pause.js |
| backupSheet | 37156 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37186 | 1 | — | 0570-back-pause.js |
| defineEach | 37188 | 13 | — | 0570-back-pause.js |
| backupApply | 37201 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37252 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37253 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37286 | 3 | — | 0580-boot.js |
| activeSkin | 37289 | 1 | — | 0580-boot.js |
| skinFace | 37291 | 6 | — | 0580-boot.js |
| openSettingAt | 37298 | 8 | — | 0580-boot.js |
| openThemes | 37307 | 5 | — | 0580-boot.js |
| closeSkinTip | 37317 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37318 | 21 | skinTip | 0580-boot.js |
| tellBars | 37342 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37352 | 7 | — | 0580-boot.js |
| addKeyHint | 37360 | 4 | — | 0580-boot.js |
| syncKeyHints | 37364 | 6 | — | 0580-boot.js |
| fitKeyHints | 37372 | 13 | — | 0580-boot.js |
| applyTheme | 37386 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37417 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37441 | 19 | — | 0580-boot.js |
| chooseLanguage | 37463 | 5 | — | 0580-boot.js |
| langAutoLabel | 37469 | 5 | — | 0580-boot.js |
| langAutoNote | 37474 | 1 | — | 0580-boot.js |
| setLanguage | 37475 | 25 | — | 0580-boot.js |
| boot | 37524 | 29 | — | 0580-boot.js |
| startupMark | 37558 | 8 | — | 0580-boot.js |
| startEngine | 37566 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
