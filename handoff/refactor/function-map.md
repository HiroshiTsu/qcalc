# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,349、ページの関数の一番上の関数 1,732、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24234 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32261 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31288 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25650 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5499 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23978 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33017 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27092 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29103 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14336 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35787 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17686 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26305 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23063 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9383 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34091 | 189 | tools | 0480-tools-1.js |
| build3d | 20371 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22056 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21141 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17909 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22855 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11804 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30888 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27461 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17165 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33830 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17429 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18473 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4936 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15039 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11973 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29337 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11125 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27642 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8499 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27755 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31161 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13078 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37976 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5428 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5428 | 3 | 2 | commit, commitWork |
| skinTip | 38041 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5428 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12462 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13078 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36679 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 920 | 44 | 1 | applyNumFmt |
| commaMode | 920 | 33 | 1 | applyNumFmt |
| engineReady | 3518 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1197 | 6 | 1 | proChanged |
| keysFolded | 2356 | 6 | 1 | foldKeys |
| rpnKeys | 2267 | 5 | 1 | buildKeypad |
| dualKeys | 2312 | 5 | 1 | applyDualKeys |
| histTouching | 1835 | 4 | 1 | histTouchEnd |
| digitsSeen | 28529 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36193 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5428 | 2 | 1 | commitWork |
| flashTimer | 5792 | 2 | 1 | flashRecorded |
| iRad | 15445 | 2 | 1 | computeCurveSolid |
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
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 902 | 4 | — | 0050-number-format.js |
| localeFormat | 909 | 11 | — | 0050-number-format.js |
| groupLike | 927 | 14 | — | 0050-number-format.js |
| applyNumFmt | 942 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 974 | 14 | — | 0050-number-format.js |
| isDigit | 988 | 1 | — | 0050-number-format.js |
| ungroupDots | 994 | 5 | — | 0050-number-format.js |
| unApart | 1002 | 1 | — | 0050-number-format.js |
| toInternal | 1003 | 12 | — | 0050-number-format.js |
| basedPoint | 1016 | 1 | — | 0050-number-format.js |
| toDisplay | 1021 | 1 | — | 0050-number-format.js |
| answerDisplay | 1023 | 1 | — | 0050-number-format.js |
| withSigns | 1024 | 7 | — | 0050-number-format.js |
| displayed | 1031 | 8 | — | 0050-number-format.js |
| mathSource | 1056 | 13 | — | 0050-number-format.js |
| commaMath | 1070 | 17 | — | 0050-number-format.js |
| decSign | 1088 | 1 | — | 0050-number-format.js |
| digitSpaces | 1100 | 27 | — | 0050-number-format.js |
| groupedRun | 1130 | 11 | — | 0050-number-format.js |
| barsProblem | 1144 | 5 | — | 0050-number-format.js |
| formatProblem | 1150 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1198 | 8 | — | 0060-pro.js |
| proOffered | 1206 | 1 | — | 0060-pro.js |
| hasPro | 1207 | 1 | — | 0060-pro.js |
| proGate | 1278 | 6 | — | 0060-pro.js |
| maxPrecision | 1284 | 1 | — | 0060-pro.js |
| try3dLeft | 1294 | 4 | — | 0060-pro.js |
| can3d | 1298 | 1 | — | 0060-pro.js |
| may3d | 1300 | 1 | — | 0060-pro.js |
| open3dOk | 1302 | 6 | — | 0060-pro.js |
| startTry3d | 1308 | 6 | — | 0060-pro.js |
| endTry3d | 1315 | 7 | — | 0060-pro.js |
| showTry3d | 1322 | 1 | — | 0060-pro.js |
| trycadLeft | 1327 | 1 | — | 0060-pro.js |
| trycadMark | 1331 | 1 | — | 0060-pro.js |
| trycadWasOn | 1332 | 1 | — | 0060-pro.js |
| cadOk | 1333 | 12 | — | 0060-pro.js |
| endTrycad | 1345 | 6 | — | 0060-pro.js |
| left3d | 1353 | 6 | — | 0060-pro.js |
| reviewApi | 1383 | 4 | — | 0060-pro.js |
| reviewRec | 1387 | 1 | — | 0060-pro.js |
| installTime | 1395 | 6 | — | 0060-pro.js |
| reviewWhy | 1402 | 22 | — | 0060-pro.js |
| reviewMoment | 1425 | 6 | — | 0060-pro.js |
| askReview | 1431 | 6 | — | 0060-pro.js |
| reviewNote | 1437 | 1 | — | 0060-pro.js |
| noteUse | 1443 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1448 | 9 | — | 0060-pro.js |
| reviewDone | 1458 | 7 | — | 0060-pro.js |
| decimalsOnly | 1472 | 1 | — | 0060-pro.js |
| optsFor | 1473 | 4 | — | 0060-pro.js |
| addNotes | 1480 | 4 | — | 0060-pro.js |
| exactBeside | 1487 | 4 | — | 0060-pro.js |
| plainerForms | 1491 | 18 | — | 0060-pro.js |
| engineOpts | 1509 | 7 | — | 0060-pro.js |
| timeLimit | 1539 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1557 | 14 | — | 0070-history.js |
| histLineCheck | 1599 | 16 | — | 0070-history.js |
| validAnsNo | 1615 | 1 | — | 0070-history.js |
| histNoOf | 1633 | 1 | — | 0070-history.js |
| numberLines | 1636 | 6 | histNo | 0070-history.js |
| ansSkip | 1651 | 1 | — | 0070-history.js |
| setAnsNos | 1660 | 4 | ansNos | 0070-history.js |
| ansOf | 1666 | 13 | — | 0070-history.js |
| ansFollowHistory | 1681 | 9 | — | 0070-history.js |
| ansOfNow | 1691 | 7 | — | 0070-history.js |
| keepAsAns | 1700 | 15 | — | 0070-history.js |
| ansAgain | 1715 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1738 | 6 | — | 0070-history.js |
| ansNowAt | 1745 | 6 | — | 0070-history.js |
| toAsk | 1766 | 1 | — | 0070-history.js |
| askUses | 1767 | 16 | — | 0070-history.js |
| saveHistoryNow | 1784 | 1 | — | 0070-history.js |
| trimHistory | 1787 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1846 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1852 | 1 | — | 0080-elements-1.js |
| histUser | 1853 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1854 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1880 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1895 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1906 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1928 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1934 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1953 | 1 | — | 0080-elements-1.js |
| pinchApply | 1956 | 9 | — | 0080-elements-1.js |
| freezeLong | 1969 | 9 | — | 0080-elements-1.js |
| thawLong | 1978 | 1 | — | 0080-elements-1.js |
| bindPinch | 1979 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2089 | 1 | — | 0080-elements-1.js |
| makeKey | 2128 | 46 | — | 0080-elements-1.js |
| bindPress | 2177 | 25 | — | 0080-elements-1.js |
| openVarPop | 2205 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2217 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2223 | 1 | — | 0080-elements-1.js |
| symPage | 2227 | 23 | — | 0080-elements-1.js |
| symFields | 2251 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2268 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2314 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2337 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2338 | 12 | — | 0080-elements-1.js |
| foldKeys | 2357 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2373 | 35 | — | 0080-elements-1.js |
| setPage | 2408 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2421 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2434 | 9 | — | 0080-elements-1.js |
| progOn | 2454 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2455 | 4 | — | 0080-elements-1.js |
| progType | 2460 | 7 | — | 0080-elements-1.js |
| progInt | 2468 | 5 | — | 0080-elements-1.js |
| progParts | 2473 | 11 | — | 0080-elements-1.js |
| progBand | 2485 | 10 | progEl | 0080-elements-1.js |
| progSave | 2495 | 1 | — | 0080-elements-1.js |
| rpnClean | 2511 | 10 | — | 0080-elements-1.js |
| rpnItem | 2522 | 8 | — | 0080-elements-1.js |
| rpnLine | 2531 | 1 | — | 0080-elements-1.js |
| rpnFill | 2533 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2540 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2547 | 1 | — | 0080-elements-1.js |
| rpnSave | 2549 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2550 | 1 | — | 0080-elements-1.js |
| rpnKey | 2554 | 7 | — | 0080-elements-1.js |
| rpnArg | 2564 | 14 | — | 0080-elements-1.js |
| rpnWork | 2581 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2591 | 1 | — | 0080-elements-1.js |
| rpnTake | 2592 | 16 | — | 0080-elements-1.js |
| rpnOp | 2608 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2633 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2644 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2655 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2661 | 7 | — | 0080-elements-1.js |
| rpnShown | 2672 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2685 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2714 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2717 | 6 | — | 0080-elements-1.js |
| progRefresh | 2724 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2729 | 37 | — | 0080-elements-1.js |
| offerUndo | 2775 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2780 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2798 | 6 | — | 0080-elements-1.js |
| nfOpts | 2808 | 1 | — | 0080-elements-1.js |
| tgt | 2812 | 1 | — | 0080-elements-1.js |
| boxed | 2812 | 1 | — | 0080-elements-1.js |
| targetChanged | 2815 | 1 | — | 0080-elements-1.js |
| boxSelected | 2817 | 1 | — | 0080-elements-1.js |
| insert | 2820 | 34 | — | 0080-elements-1.js |
| naturalKey | 2859 | 17 | — | 0080-elements-1.js |
| naturalMove | 2878 | 11 | — | 0080-elements-1.js |
| mlOn | 2897 | 1 | — | 0080-elements-1.js |
| mlSetup | 2908 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2939 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2941 | 1 | — | 0080-elements-1.js |
| mlFromField | 2945 | 22 | — | 0080-elements-1.js |
| mlPlain | 2967 | 5 | — | 0080-elements-1.js |
| mlChanged | 2974 | 9 | — | 0080-elements-1.js |
| mlText | 2983 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2984 | 2 | — | 0080-elements-1.js |
| mlWords | 2987 | 5 | — | 0080-elements-1.js |
| mlInsert | 2993 | 14 | — | 0080-elements-1.js |
| mlAction | 3008 | 8 | — | 0080-elements-1.js |
| action | 3016 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3106 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3225 | 14 | — | 0080-elements-1.js |
| autosize | 3239 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3261 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3268 | 15 | — | 0080-elements-1.js |
| revealX | 3283 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3306 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3341 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3342 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3378 | 1 | — | 0086-key-modes.js |
| kmParen | 3380 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3386 | 5 | — | 0086-key-modes.js |
| kmBuild | 3391 | 12 | — | 0086-key-modes.js |
| kmTitle | 3403 | 1 | — | 0086-key-modes.js |
| kmChoose | 3404 | 5 | — | 0086-key-modes.js |
| kmSet | 3409 | 4 | — | 0086-key-modes.js |
| kmSync | 3414 | 22 | — | 0086-key-modes.js |
| kmLeave | 3437 | 1 | — | 0086-key-modes.js |
| focusExpr | 3438 | 11 | — | 0090-elements-2.js |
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
| updateMathView | 3596 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3629 | 9 | — | 0090-elements-2.js |
| mathMarks | 3641 | 9 | — | 0090-elements-2.js |
| naturalSource | 3654 | 8 | — | 0090-elements-2.js |
| revealAt | 3662 | 10 | — | 0090-elements-2.js |
| revealIn | 3673 | 5 | — | 0090-elements-2.js |
| inputNotes | 3723 | 70 | — | 0090-elements-2.js |
| withNotes | 3795 | 10 | — | 0090-elements-2.js |
| previewFor | 3807 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3832 | 9 | — | 0090-elements-2.js |
| previewRefs | 3844 | 9 | — | 0090-elements-2.js |
| runPreview | 3853 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3890 | 16 | — | 0090-elements-2.js |
| resultOf | 3908 | 1 | — | 0090-elements-2.js |
| shownText | 3909 | 6 | — | 0090-elements-2.js |
| displayResult | 3915 | 6 | — | 0090-elements-2.js |
| copyResultText | 3923 | 5 | — | 0090-elements-2.js |
| latexOf | 3931 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3965 | 20 | — | 0090-elements-2.js |
| ungroupText | 3987 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3993 | 4 | — | 0090-elements-2.js |
| resultText | 3997 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4008 | 40 | — | 0090-elements-2.js |
| supText | 4061 | 1 | — | 0090-elements-2.js |
| topApprox | 4063 | 13 | — | 0090-elements-2.js |
| resultLines | 4077 | 7 | — | 0090-elements-2.js |
| hasUnits | 4085 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4091 | 7 | — | 0090-elements-2.js |
| numberNodes | 4101 | 41 | — | 0090-elements-2.js |
| plainInto | 4143 | 14 | — | 0090-elements-2.js |
| groupText | 4163 | 14 | — | 0090-elements-2.js |
| mathWords | 4181 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4245 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4276 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4313 | 7 | — | 0090-elements-2.js |
| showResult | 4320 | 20 | — | 0090-elements-2.js |
| showReply | 4340 | 1 | — | 0090-elements-2.js |
| fitLines | 4343 | 33 | — | 0090-elements-2.js |
| isMathWord | 4379 | 1 | — | 0090-elements-2.js |
| mathResult | 4382 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4593 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4594 | 6 | — | 0090-elements-2.js |
| argName | 4680 | 8 | — | 0090-elements-2.js |
| argNames | 4688 | 1 | — | 0090-elements-2.js |
| kindText | 4689 | 7 | — | 0090-elements-2.js |
| localMessage | 4698 | 16 | — | 0090-elements-2.js |
| sayable | 4722 | 1 | — | 0090-elements-2.js |
| POLE | 4723 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4724 | 1 | — | 0090-elements-2.js |
| typedCall | 4726 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4730 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4741 | 1 | — | 0100-giac-1.js |
| casKind | 4745 | 4 | — | 0100-giac-1.js |
| lateReply | 4749 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4751 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4764 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4765 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4775 | 7 | — | 0100-giac-1.js |
| casHint | 4783 | 13 | — | 0100-giac-1.js |
| casLoad | 4799 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4803 | 9 | — | 0100-giac-1.js |
| casFailText | 4814 | 1 | — | 0100-giac-1.js |
| casPlain | 4821 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4822 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4827 | 6 | — | 0100-giac-1.js |
| casChecks | 4836 | 1 | — | 0100-giac-1.js |
| casSame | 4837 | 1 | — | 0100-giac-1.js |
| casClose | 4837 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4838 | 1 | — | 0100-giac-1.js |
| casCheck | 4838 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4845 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4875 | 21 | — | 0100-giac-1.js |
| casAngled | 4901 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4907 | 16 | — | 0100-giac-1.js |
| casSigned | 4926 | 9 | — | 0100-giac-1.js |
| casTry | 4936 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5084 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5107 | 64 | — | 0100-giac-1.js |
| whyNone | 5172 | 6 | — | 0100-giac-1.js |
| topArgs | 5179 | 10 | — | 0100-giac-1.js |
| orderNote | 5191 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5194 | 1 | — | 0100-giac-1.js |
| engineForm | 5195 | 1 | — | 0100-giac-1.js |
| exactAgain | 5206 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5217 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5255 | 15 | — | 0100-giac-1.js |
| quantityName | 5270 | 1 | — | 0100-giac-1.js |
| dimText | 5272 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5284 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5289 | 25 | — | 0100-giac-1.js |
| showPreview | 5322 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5334 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5335 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5336 | 36 | — | 0100-giac-1.js |
| inchHint | 5375 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5386 | 1 | — | 0100-giac-1.js |
| symbolNote | 5389 | 21 | — | 0100-giac-1.js |
| inchNote | 5410 | 10 | — | 0100-giac-1.js |
| cutMessage | 5421 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5443 | 1 | — | 0100-giac-1.js |
| fieldStep | 5444 | 1 | — | 0100-giac-1.js |
| later | 5445 | 1 | — | 0100-giac-1.js |
| waits | 5446 | 1 | — | 0100-giac-1.js |
| commit | 5467 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5486 | 7 | — | 0100-giac-1.js |
| exactCame | 5496 | 3 | — | 0100-giac-1.js |
| commitWork | 5499 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5784 | 1 | — | 0100-giac-1.js |
| keptStale | 5785 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5789 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5793 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5803 | 12 | — | 0100-giac-1.js |
| keepLine | 5815 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5856 | 20 | — | 0100-giac-1.js |
| releaseKept | 5878 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5910 | 1 | — | 0100-giac-1.js |
| keptCut | 5917 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5968 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5993 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6021 | 16 | — | 0100-giac-1.js |
| definitionMade | 6037 | 26 | — | 0100-giac-1.js |
| setInput | 6063 | 12 | — | 0100-giac-1.js |
| hasAns | 6081 | 1 | — | 0110-giac-2.js |
| ansResolved | 6082 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6103 | 7 | — | 0110-giac-2.js |
| announce | 6135 | 7 | — | 0110-giac-2.js |
| formBoxes | 6168 | 1 | — | 0110-giac-2.js |
| cfRow | 6170 | 1 | — | 0110-giac-2.js |
| cfCol | 6171 | 1 | — | 0110-giac-2.js |
| cfOp | 6172 | 1 | — | 0110-giac-2.js |
| cfBig | 6173 | 1 | — | 0110-giac-2.js |
| cfT | 6174 | 1 | — | 0110-giac-2.js |
| cfLbl | 6175 | 1 | — | 0110-giac-2.js |
| textWidth | 6275 | 1 | — | 0110-giac-2.js |
| cfTeX | 6277 | 1 | — | 0110-giac-2.js |
| renderTeX | 6278 | 4 | — | 0110-giac-2.js |
| scanBox | 6286 | 11 | — | 0110-giac-2.js |
| boxText | 6298 | 5 | — | 0110-giac-2.js |
| asUnknown | 6306 | 5 | — | 0110-giac-2.js |
| formUnknown | 6314 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6316 | 9 | — | 0110-giac-2.js |
| formVar | 6326 | 5 | — | 0110-giac-2.js |
| formValue | 6331 | 10 | — | 0110-giac-2.js |
| eqNames | 6342 | 4 | — | 0110-giac-2.js |
| countEq | 6346 | 1 | — | 0110-giac-2.js |
| formProblems | 6348 | 36 | — | 0110-giac-2.js |
| formMissing | 6385 | 9 | — | 0110-giac-2.js |
| openForm | 6395 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6518 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6580 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6604 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6654 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6658 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6693 | 7 | — | 0110-giac-2.js |
| showCellPos | 6700 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6705 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6734 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6744 | 1 | — | 0110-giac-2.js |
| buildEquations | 6745 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6779 | 2 | — | 0110-giac-2.js |
| removeEquation | 6781 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6792 | 6 | — | 0110-giac-2.js |
| eqSide | 6799 | 5 | — | 0110-giac-2.js |
| solveExpr | 6804 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6818 | 4 | — | 0110-giac-2.js |
| closeForm | 6822 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6834 | 4 | — | 0110-giac-2.js |
| focusBox | 6841 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6850 | 11 | — | 0110-giac-2.js |
| formEnter | 6864 | 17 | — | 0110-giac-2.js |
| formChanged | 6881 | 68 | — | 0110-giac-2.js |
| revealResult | 6953 | 14 | — | 0110-giac-2.js |
| formInsert | 6968 | 17 | — | 0110-giac-2.js |
| formCalculate | 6985 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7018 | 8 | — | 0110-giac-2.js |
| formRestore | 7026 | 8 | — | 0110-giac-2.js |
| formRemember | 7035 | 19 | — | 0110-giac-2.js |
| keepDraft | 7057 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7062 | 5 | — | 0110-giac-2.js |
| formStep | 7068 | 14 | — | 0110-giac-2.js |
| formClear | 7082 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7093 | 23 | — | 0110-giac-2.js |
| matrixCells | 7117 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7127 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7140 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7157 | 11 | — | 0110-giac-2.js |
| pasteValue | 7170 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7178 | 10 | — | 0110-giac-2.js |
| pastedValues | 7189 | 12 | — | 0110-giac-2.js |
| pasteText | 7203 | 6 | — | 0110-giac-2.js |
| clipApi | 7212 | 1 | — | 0110-giac-2.js |
| clipShow | 7215 | 4 | — | 0110-giac-2.js |
| clipLook | 7219 | 8 | — | 0110-giac-2.js |
| clipPaste | 7227 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7240 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7307 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7316 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7345 | 27 | — | 0110-giac-2.js |
| parseBlock | 7372 | 17 | — | 0110-giac-2.js |
| formPaste | 7389 | 42 | — | 0110-giac-2.js |
| splitTop | 7433 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7444 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7487 | 9 | — | 0110-giac-2.js |
| hasX | 7502 | 1 | — | 0110-giac-2.js |
| r6 | 7503 | 1 | — | 0110-giac-2.js |
| eqVars | 7504 | 4 | — | 0110-giac-2.js |
| formGraphable | 7508 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7528 | 12 | — | 0110-giac-2.js |
| around | 7540 | 1 | — | 0110-giac-2.js |
| pairText | 7541 | 1 | — | 0110-giac-2.js |
| formGraph | 7542 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7626 | 11 | — | 0120-giac-3.js |
| plotSystem | 7638 | 15 | — | 0120-giac-3.js |
| matrixRows | 7664 | 15 | — | 0120-giac-3.js |
| graphRoute | 7679 | 39 | — | 0120-giac-3.js |
| graphOf | 7718 | 23 | — | 0120-giac-3.js |
| graphLabel | 7742 | 2 | — | 0120-giac-3.js |
| plottable | 7749 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7758 | 1 | — | 0120-giac-3.js |
| beforeClose | 7760 | 4 | — | 0120-giac-3.js |
| selectBox | 7766 | 17 | — | 0120-giac-3.js |
| firstPart | 7785 | 1 | — | 0120-giac-3.js |
| referenceParts | 7799 | 1 | — | 0120-giac-3.js |
| referenceText | 7800 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7801 | 1 | — | 0120-giac-3.js |
| lineRefs | 7803 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7804 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7831 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7853 | 1 | — | 0120-giac-3.js |
| refsPut | 7855 | 22 | — | 0120-giac-3.js |
| putAns | 7881 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7892 | 1 | — | 0120-giac-3.js |
| isOwnName | 7903 | 1 | — | 0120-giac-3.js |
| ansApart | 7904 | 1 | — | 0120-giac-3.js |
| ansFixed | 7905 | 12 | — | 0120-giac-3.js |
| ansNot | 7917 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7931 | 1 | — | 0120-giac-3.js |
| hasConstant | 7964 | 4 | — | 0120-giac-3.js |
| rowValue | 7969 | 9 | — | 0120-giac-3.js |
| insertText | 7982 | 1 | — | 0120-giac-3.js |
| wrapValue | 7983 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7986 | 7 | — | 0120-giac-3.js |
| roundHowText | 7994 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8000 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8006 | 1 | — | 0120-giac-3.js |
| sureZeros | 8011 | 5 | — | 0120-giac-3.js |
| farFrom | 8017 | 8 | — | 0120-giac-3.js |
| halfUlp | 8026 | 1 | — | 0120-giac-3.js |
| keptValue | 8034 | 10 | — | 0120-giac-3.js |
| applyUnc | 8046 | 1 | — | 0120-giac-3.js |
| settlePM | 8051 | 1 | — | 0120-giac-3.js |
| settleUnc | 8056 | 23 | — | 0120-giac-3.js |
| pmRight | 8096 | 1 | — | 0120-giac-3.js |
| lossKind | 8097 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8112 | 1 | — | 0120-giac-3.js |
| lossFound | 8116 | 18 | — | 0120-giac-3.js |
| settleLoss | 8136 | 35 | — | 0120-giac-3.js |
| lossPreview | 8173 | 6 | — | 0120-giac-3.js |
| decParts | 8181 | 1 | — | 0120-giac-3.js |
| sigDigits | 8183 | 1 | — | 0120-giac-3.js |
| roundSig | 8185 | 1 | — | 0120-giac-3.js |
| decAgree | 8187 | 1 | — | 0120-giac-3.js |
| curPrecision | 8189 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8193 | 1 | — | 0120-giac-3.js |
| ansBack | 8209 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8227 | 1 | — | 0120-giac-3.js |
| bigGet | 8233 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8236 | 1 | — | 0120-giac-3.js |
| bigTried | 8237 | 1 | — | 0120-giac-3.js |
| hpGet | 8238 | 1 | — | 0120-giac-3.js |
| selUnc | 8242 | 5 | — | 0120-giac-3.js |
| lineUsable | 8248 | 1 | — | 0120-giac-3.js |
| refApprox | 8250 | 7 | — | 0120-giac-3.js |
| refineRefs | 8261 | 36 | — | 0120-giac-3.js |
| askExact | 8303 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8311 | 10 | — | 0120-giac-3.js |
| knowSure | 8323 | 26 | — | 0120-giac-3.js |
| sureRefs | 8350 | 6 | — | 0120-giac-3.js |
| lineAgain | 8361 | 1 | — | 0120-giac-3.js |
| ungrouped | 8362 | 1 | — | 0120-giac-3.js |
| bigExact | 8363 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8404 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8416 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8422 | 4 | — | 0120-giac-3.js |
| insertResult | 8427 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8466 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8475 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8477 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8483 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8484 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8492 | 1 | — | 0120-giac-3.js |
| renderHistory | 8500 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8539 | 4 | — | 0120-giac-3.js |
| drawOlder | 8543 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8558 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8562 | 12 | — | 0120-giac-3.js |
| historyItem | 8575 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8638 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8664 | 16 | — | 0120-giac-3.js |
| oneItems | 8687 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8688 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8689 | 11 | — | 0120-giac-3.js |
| oneLines | 8700 | 14 | — | 0120-giac-3.js |
| edgeFade | 8716 | 6 | — | 0120-giac-3.js |
| fadeSel | 8726 | 1 | — | 0120-giac-3.js |
| fadesIn | 8727 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8740 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8752 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8783 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8835 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8836 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8844 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8879 | 1 | — | 0120-giac-3.js |
| historyMenu | 8880 | 93 | — | 0120-giac-3.js |
| functionOfX | 8976 | 8 | — | 0120-giac-3.js |
| outerParens | 8985 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9004 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9063 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9073 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9083 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9096 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9101 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9113 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9115 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9128 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9131 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9151 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9157 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9158 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9165 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9195 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9196 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9200 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9218 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9336 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9383 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9574 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9636 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9671 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9692 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10806 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10820 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10823 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10829 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10830 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10847 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10851 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10852 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10864 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10874 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10936 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10976 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11109 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11151 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11158 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11159 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11171 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11172 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11173 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11174 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11180 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11206 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11217 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11231 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11299 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11341 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11350 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11359 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11368 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11378 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11394 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11402 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11408 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11424 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11429 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11441 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11442 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11444 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11447 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11453 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11466 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11467 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11469 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11476 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11494 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11505 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11510 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11524 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11540 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11547 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11555 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11556 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11605 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11607 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11654 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11672 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11680 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11701 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11702 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11715 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11731 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11765 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11779 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11786 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11787 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11799 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11804 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11965 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11975 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11993 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12002 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12023 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12029 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12050 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12056 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12066 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12081 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12113 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12118 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12157 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12187 | 4 | — | 0150-a-line-of-the.js |
| layers | 12191 | 17 | — | 0150-a-line-of-the.js |
| panel | 12210 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12255 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12330 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12338 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12355 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12406 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12436 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12463 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12468 | 14 | — | 0160-examples.js |
| runStarter | 12482 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12492 | 1 | — | 0160-examples.js |
| useExample | 12634 | 4 | — | 0160-examples.js |
| openExamples | 12638 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12674 | 8 | — | 0170-catalogs.js |
| readCatalog | 12682 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12720 | 7 | — | 0170-catalogs.js |
| catName | 12764 | 1 | — | 0170-catalogs.js |
| openCatalog | 12917 | 68 | — | 0170-catalogs.js |
| localName | 12990 | 8 | — | 0170-catalogs.js |
| catalogRow | 12998 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13038 | 6 | — | 0170-catalogs.js |
| argSep | 13046 | 1 | — | 0170-catalogs.js |
| syntaxText | 13047 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13058 | 4 | — | 0170-catalogs.js |
| useItem | 13062 | 5 | — | 0170-catalogs.js |
| unitText | 13104 | 5 | — | 0170-catalogs.js |
| loadSugData | 13109 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13116 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13144 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13160 | 15 | — | 0170-catalogs.js |
| unitsIn | 13177 | 14 | — | 0170-catalogs.js |
| unitNote | 13191 | 1 | — | 0170-catalogs.js |
| conversionChips | 13230 | 13 | — | 0170-catalogs.js |
| nameChips | 13245 | 40 | — | 0170-catalogs.js |
| unitCategory | 13286 | 4 | — | 0170-catalogs.js |
| showSuggest | 13290 | 11 | — | 0170-catalogs.js |
| applySuggest | 13302 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13329 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13371 | 62 | — | 0170-catalogs.js |
| argContext | 13439 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13457 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13494 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13526 | 1 | — | 0180-plot.js |
| topParts | 13528 | 12 | — | 0180-plot.js |
| topEquals | 13541 | 9 | — | 0180-plot.js |
| polarText | 13551 | 1 | — | 0180-plot.js |
| lineItems | 13553 | 28 | — | 0180-plot.js |
| equal2dKey | 13585 | 1 | — | 0180-plot.js |
| equal2dFor | 13586 | 9 | — | 0180-plot.js |
| plotItems | 13595 | 7 | — | 0180-plot.js |
| itemDefines | 13605 | 1 | — | 0180-plot.js |
| boxKind | 13620 | 1 | — | 0180-plot.js |
| tRange | 13622 | 1 | — | 0180-plot.js |
| sampleCurve | 13624 | 28 | — | 0180-plot.js |
| marchCells | 13654 | 48 | — | 0180-plot.js |
| gridAxis | 13702 | 1 | — | 0180-plot.js |
| computeImplicit | 13704 | 50 | — | 0180-plot.js |
| implicitWindow | 13755 | 8 | — | 0180-plot.js |
| shownExpr | 13766 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13778 | 1 | — | 0190-sliders.js |
| fkLetters | 13781 | 4 | — | 0190-sliders.js |
| sliderLetters | 13785 | 10 | — | 0190-sliders.js |
| withSliders | 13796 | 4 | — | 0190-sliders.js |
| sliderOf | 13803 | 9 | — | 0190-sliders.js |
| sliderSet | 13812 | 5 | — | 0190-sliders.js |
| sliderValues | 13817 | 5 | — | 0190-sliders.js |
| sliderShown | 13822 | 1 | — | 0190-sliders.js |
| sliderBox | 13825 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13953 | 22 | — | 0190-sliders.js |
| sliderGif | 13977 | 39 | — | 0190-sliders.js |
| frameWithBand | 14017 | 12 | — | 0190-sliders.js |
| closedCurve | 14031 | 6 | — | 0190-sliders.js |
| selfCrossings | 14043 | 35 | — | 0190-sliders.js |
| crossesItself | 14078 | 40 | — | 0190-sliders.js |
| polarCover | 14127 | 42 | — | 0190-sliders.js |
| overlapShare | 14169 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14209 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14240 | 1 | — | 0190-sliders.js |
| curveValue | 14241 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14262 | 23 | — | 0190-sliders.js |
| computeCurves | 14285 | 12 | — | 0190-sliders.js |
| curvesBox | 14298 | 8 | — | 0190-sliders.js |
| drawCurves | 14306 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14326 | 10 | — | 0190-sliders.js |
| openPlot | 14336 | 212 | — | 0190-sliders.js |
| openPlotWith | 14556 | 30 | — | 0190-sliders.js |
| askEngine | 14591 | 4 | — | 0190-sliders.js |
| askNumber | 14600 | 4 | — | 0190-sliders.js |
| askText | 14606 | 1 | — | 0190-sliders.js |
| withoutC | 14610 | 8 | — | 0190-sliders.js |
| applyPending | 14619 | 45 | — | 0190-sliders.js |
| compute | 14664 | 98 | — | 0190-sliders.js |
| autoView | 14762 | 50 | — | 0190-sliders.js |
| ctlRoom | 14813 | 4 | — | 0190-sliders.js |
| withoutRoom | 14818 | 5 | — | 0190-sliders.js |
| gifRoom | 14824 | 5 | — | 0190-sliders.js |
| niceStep | 14829 | 6 | — | 0190-sliders.js |
| fmt | 14836 | 7 | — | 0190-sliders.js |
| gridValues | 14845 | 8 | — | 0190-sliders.js |
| viewOk | 14854 | 4 | — | 0190-sliders.js |
| draw | 14858 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14969 | 27 | — | 0190-sliders.js |
| shortValue | 14998 | 10 | — | 0190-sliders.js |
| zoom | 15008 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15039 | 134 | — | 0190-sliders.js |
| showPoint | 15173 | 22 | — | 0190-sliders.js |
| setItems | 15196 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15228 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15276 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15277 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15282 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15298 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15302 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15303 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15318 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15347 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15357 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15382 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15455 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15466 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15477 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15487 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15513 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15531 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15555 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15567 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15576 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15589 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15609 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15632 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15640 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15642 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15656 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15684 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15690 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15715 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15735 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15758 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15764 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15771 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15793 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15824 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15830 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15840 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15872 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15892 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15894 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15904 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15922 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15931 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15947 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15959 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15972 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15974 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15979 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15985 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15986 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15988 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15989 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15996 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16006 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16014 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16066 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16071 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16079 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16094 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16126 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16194 | 62 | — | 0230-area.js |
| syncAreaBox | 16257 | 8 | — | 0230-area.js |
| setAreaOpen | 16267 | 11 | — | 0230-area.js |
| revToggled | 16280 | 11 | — | 0230-area.js |
| revFailed | 16299 | 6 | — | 0230-area.js |
| revLit | 16305 | 1 | — | 0230-area.js |
| revTo3d | 16306 | 25 | — | 0230-area.js |
| revHint | 16333 | 13 | — | 0230-area.js |
| revReady | 16348 | 7 | — | 0230-area.js |
| buildShapes | 16359 | 27 | — | 0230-area.js |
| buildShapes2d | 16386 | 1 | — | 0230-area.js |
| drawShape2d | 16389 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16401 | 23 | — | 0230-area.js |
| areaG | 16424 | 1 | — | 0230-area.js |
| areaTyped | 16428 | 1 | — | 0230-area.js |
| areaPairChanged | 16429 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16501 | 16 | — | 0230-area.js |
| findCrossings | 16521 | 44 | — | 0230-area.js |
| crossingsOver | 16568 | 12 | — | 0230-area.js |
| niceNumber | 16582 | 14 | — | 0230-area.js |
| short | 16596 | 1 | — | 0230-area.js |
| splitRoots | 16598 | 8 | — | 0230-area.js |
| computeArea | 16609 | 11 | — | 0230-area.js |
| areaNotDrawn | 16621 | 10 | — | 0230-area.js |
| areaKey | 16632 | 4 | — | 0230-area.js |
| showAreaMode | 16636 | 7 | — | 0230-area.js |
| setAreaMode | 16643 | 11 | — | 0230-area.js |
| revealArea | 16655 | 9 | — | 0230-area.js |
| computeAreaOnly | 16665 | 95 | — | 0230-area.js |
| seriesY | 16762 | 11 | — | 0230-area.js |
| drawArea | 16773 | 88 | — | 0230-area.js |
| fmtK | 16862 | 5 | — | 0230-area.js |
| revState | 16868 | 4 | — | 0230-area.js |
| revUndoable | 16872 | 12 | — | 0230-area.js |
| revRestore | 16884 | 7 | — | 0230-area.js |
| revOpen | 16892 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16911 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16912 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16914 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16919 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16931 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16934 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16947 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16962 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17011 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17018 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17025 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17036 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17059 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17080 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17094 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17104 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17108 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17163 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17165 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17311 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17338 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17429 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17575 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17607 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17620 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17636 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17637 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17639 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17651 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17664 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17671 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17675 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17686 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17892 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17909 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18075 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18093 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18096 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18120 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18140 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18147 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18172 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18185 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18251 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18364 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18399 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18412 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18442 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18464 | 1 | — | 0260-volume.js |
| shapeTo3d | 18466 | 7 | — | 0260-volume.js |
| buildVolume3d | 18473 | 143 | — | 0260-volume.js |
| volumeAuto | 18618 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18630 | 6 | — | 0260-volume.js |
| drawSphere | 18638 | 26 | — | 0260-volume.js |
| clearVolume | 18665 | 8 | — | 0260-volume.js |
| setVolumeShade | 18675 | 15 | — | 0260-volume.js |
| solidNow | 18698 | 7 | — | 0260-volume.js |
| showSolidValues | 18705 | 17 | — | 0260-volume.js |
| solidRefresh | 18723 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18728 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18735 | 30 | — | 0260-volume.js |
| volumeSetup | 18766 | 10 | — | 0260-volume.js |
| realRegion | 18786 | 10 | — | 0260-volume.js |
| findRealRegion | 18796 | 58 | — | 0260-volume.js |
| signChanges | 18855 | 9 | — | 0260-volume.js |
| polar | 18864 | 1 | — | 0260-volume.js |
| regionExpr | 18867 | 6 | — | 0260-volume.js |
| regionNumeric | 18875 | 10 | — | 0260-volume.js |
| regionDigits | 18886 | 1 | — | 0260-volume.js |
| regionExact | 18892 | 1 | — | 0260-volume.js |
| regionIntegral | 18895 | 8 | — | 0260-volume.js |
| aboutValue | 18904 | 1 | — | 0260-volume.js |
| computeVolume | 18907 | 32 | — | 0260-volume.js |
| encOffer | 18942 | 9 | — | 0260-volume.js |
| computeSurface | 18953 | 71 | — | 0260-volume.js |
| encD | 19047 | 1 | — | 0260-volume.js |
| encGrid | 19049 | 5 | — | 0260-volume.js |
| encParts | 19055 | 22 | — | 0260-volume.js |
| encEdge | 19079 | 14 | — | 0260-volume.js |
| nearSimples | 19094 | 12 | — | 0260-volume.js |
| nearSimple | 19106 | 1 | — | 0260-volume.js |
| shiftSq | 19108 | 1 | — | 0260-volume.js |
| encValues | 19110 | 1 | — | 0260-volume.js |
| encRound | 19112 | 39 | — | 0260-volume.js |
| encRect | 19153 | 33 | — | 0260-volume.js |
| encSum | 19188 | 28 | — | 0260-volume.js |
| encNumeric | 19218 | 6 | — | 0260-volume.js |
| encText | 19225 | 12 | — | 0260-volume.js |
| encExpr | 19239 | 13 | — | 0260-volume.js |
| encIntegral | 19254 | 20 | — | 0260-volume.js |
| encRegion | 19277 | 34 | — | 0260-volume.js |
| computeEnclosed | 19312 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19402 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19403 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19416 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19428 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19449 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19451 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19551 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19624 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19641 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19641 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19643 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19651 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19666 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19674 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19680 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19715 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19725 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19737 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19821 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19827 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19836 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19915 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19917 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19926 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19951 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19982 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20048 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20068 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20081 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20092 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20093 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20099 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20157 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20158 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20158 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20159 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20160 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20161 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20162 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20199 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20213 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20214 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20220 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20244 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20253 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20288 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20298 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20305 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20323 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20330 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20358 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20365 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20370 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20371 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20559 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20572 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20622 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20630 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20646 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20680 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20698 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20699 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20706 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20712 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20724 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20729 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20744 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20763 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20784 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20834 | 10 | — | 0290-3d-plot-1.js |
| labText | 20845 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20848 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20849 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20860 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20875 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20880 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20899 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20914 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20943 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20945 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20947 | 1 | — | 0290-3d-plot-1.js |
| digits | 20949 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20959 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20963 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20970 | 29 | — | 0290-3d-plot-1.js |
| digText | 21000 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21009 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21011 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21013 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21017 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21029 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21109 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21118 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21134 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21141 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21314 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21341 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21370 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21391 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21403 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21416 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21429 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21487 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21490 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21519 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21597 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21628 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21669 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21714 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21721 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21727 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21736 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21741 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21747 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21748 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21749 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21753 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21754 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21755 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21763 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21815 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21839 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21896 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21926 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21959 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21983 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21990 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22049 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22056 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22267 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22286 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22329 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22332 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22333 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22335 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22339 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22345 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22460 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22509 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22529 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22664 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22677 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22734 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22855 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23020 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23063 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23264 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23285 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23287 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23298 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23317 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23348 | 1 | — | 0310-3d-plot-3.js |
| pp | 23350 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23353 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23360 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23370 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23377 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23415 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23455 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23463 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23470 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23500 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23502 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23509 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23526 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23540 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23615 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23730 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23800 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23829 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23882 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23907 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23966 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23978 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24230 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24234 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25021 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25034 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25055 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25086 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25306 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25307 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25309 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25318 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25319 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25321 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25324 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25325 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25331 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25342 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25343 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25356 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25389 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25403 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25423 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25446 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25470 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25490 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25507 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25512 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25518 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25532 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25533 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25550 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25576 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25587 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25611 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25624 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25650 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26190 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26196 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26198 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26217 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26275 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26279 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26285 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26293 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26305 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26507 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26569 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26572 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26575 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26576 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26577 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26603 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26610 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26622 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26631 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26651 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26674 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26680 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26684 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26703 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26741 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26785 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26819 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26821 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26822 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26828 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26830 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26842 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26855 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26867 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26878 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26897 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26910 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26932 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26939 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26951 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26956 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27001 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27029 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27044 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27092 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27312 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27337 | 14 | — | 0380-user-definitions.js |
| noteNames | 27352 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27371 | 8 | — | 0380-user-definitions.js |
| noArgument | 27380 | 1 | — | 0380-user-definitions.js |
| savedForm | 27382 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27387 | 30 | — | 0380-user-definitions.js |
| renameDef | 27421 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27432 | 5 | — | 0380-user-definitions.js |
| defsNow | 27438 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27444 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27460 | 1 | — | 0380-user-definitions.js |
| openDefs | 27461 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27616 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27624 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27643 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27671 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27681 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27682 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27691 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27702 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27712 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27756 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27777 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27789 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27802 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27815 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27816 | 28 | — | 0400-history-search-selection.js |
| selKey | 27849 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27850 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27874 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27899 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27907 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27936 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27944 | 12 | — | 0400-history-search-selection.js |
| selMore | 27956 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28029 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28034 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28046 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28047 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28063 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28072 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28102 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28116 | 7 | — | 0410-memory-keys.js |
| showMemory | 28123 | 10 | — | 0410-memory-keys.js |
| memOp | 28139 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28158 | 1 | — | 0410-memory-keys.js |
| memRecall | 28167 | 3 | — | 0410-memory-keys.js |
| memAdd | 28172 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28241 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28258 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28263 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28280 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28290 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28296 | 5 | — | 0420-what-is-new.js |
| closeNews | 28303 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28304 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28360 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28383 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28384 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28387 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28398 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28400 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28429 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28439 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28444 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28453 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28503 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28505 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28521 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28530 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28539 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28557 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28579 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28597 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28606 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28623 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28626 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28632 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28641 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28651 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28662 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28687 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28691 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28698 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28719 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28720 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28734 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28740 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28746 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28761 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28865 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28872 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28900 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28906 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28915 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28922 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28929 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28931 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28937 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28942 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28947 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28948 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28949 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28958 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28963 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28974 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28981 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29005 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29008 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29025 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29056 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29063 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29066 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29069 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29073 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29084 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29103 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29322 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29340 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29342 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29350 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29353 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29362 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29369 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29376 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29404 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29405 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29409 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29421 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29435 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29497 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29530 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29618 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29631 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29668 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29670 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29672 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29675 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29682 | 1 | — | 0440-everyday-calculations.js |
| grown | 29685 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29687 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29766 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29768 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29807 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29814 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29816 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29817 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29819 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29819 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29821 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29823 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29826 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29830 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29830 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29832 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29833 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29834 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29836 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29838 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29851 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29855 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29856 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29860 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29919 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29929 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29939 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30037 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30111 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30160 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30237 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30277 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30283 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30341 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30348 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30350 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30371 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30374 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30378 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30424 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30443 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30449 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30455 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30504 | 4 | — | 0450-conversion.js |
| fuelTo | 30508 | 1 | — | 0450-conversion.js |
| fuelFrom | 30509 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30512 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30531 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30533 | 5 | — | 0460-statistics-1.js |
| statNum | 30539 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30554 | 5 | — | 0460-statistics-1.js |
| statVal | 30563 | 4 | — | 0460-statistics-1.js |
| statPlain | 30575 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30586 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30598 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30610 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30623 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30630 | 4 | — | 0460-statistics-1.js |
| statMedian | 30640 | 1 | — | 0460-statistics-1.js |
| statSum | 30644 | 5 | — | 0460-statistics-1.js |
| statOne | 30650 | 17 | — | 0460-statistics-1.js |
| allSame | 30670 | 1 | — | 0460-statistics-1.js |
| statLine | 30673 | 17 | — | 0460-statistics-1.js |
| statR2 | 30692 | 10 | — | 0460-statistics-1.js |
| statModels | 30703 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30820 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30834 | 1 | — | 0460-statistics-1.js |
| notePut | 30835 | 1 | — | 0460-statistics-1.js |
| noteSum | 30836 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30837 | 21 | — | 0460-statistics-1.js |
| slipKey | 30886 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30888 | 155 | — | 0460-statistics-1.js |
| importDecode | 31058 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31075 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31096 | 7 | — | 0460-statistics-1.js |
| importParse | 31104 | 33 | — | 0460-statistics-1.js |
| importFailText | 31137 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31148 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31163 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31238 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31262 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31268 | 2 | — | 0460-statistics-1.js |
| noteWord | 31272 | 1 | — | 0460-statistics-1.js |
| noteUses | 31274 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31288 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31966 | 9 | — | 0460-statistics-1.js |
| DISTS | 31976 | 7 | — | 0460-statistics-1.js |
| distCheck | 31985 | 7 | — | 0460-statistics-1.js |
| distPdf | 31993 | 14 | — | 0460-statistics-1.js |
| distMoments | 32028 | 7 | — | 0470-statistics-2.js |
| distRange | 32035 | 8 | — | 0470-statistics-2.js |
| distExpr | 32049 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32066 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32109 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32137 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32153 | 8 | — | 0470-statistics-2.js |
| tickNum | 32161 | 1 | — | 0470-statistics-2.js |
| binStep | 32165 | 10 | — | 0470-statistics-2.js |
| statPoly | 32176 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32197 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32199 | 1 | — | 0470-statistics-2.js |
| statsNow | 32205 | 1 | — | 0470-statistics-2.js |
| statsWith | 32212 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32224 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32247 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32261 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 33003 | 5 | — | 0470-statistics-2.js |
| convertPane | 33010 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33017 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33453 | 1 | — | 0480-tools-1.js |
| toolMatches | 33454 | 6 | — | 0480-tools-1.js |
| toolTexts | 33465 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33478 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33487 | 4 | — | 0480-tools-1.js |
| toolMoment | 33496 | 1 | — | 0480-tools-1.js |
| toolCopy | 33497 | 1 | — | 0480-tools-1.js |
| toolKeep | 33498 | 1 | — | 0480-tools-1.js |
| toolMemo | 33500 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33501 | 1 | — | 0480-tools-1.js |
| itApi | 33502 | 8 | — | 0480-tools-1.js |
| loadCAD | 33511 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33517 | 4 | — | 0480-tools-1.js |
| cadApi | 33521 | 12 | — | 0480-tools-1.js |
| openCAD | 33533 | 4 | — | 0480-tools-1.js |
| pickCad | 33539 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33564 | 8 | — | 0480-tools-1.js |
| cadArrived | 33572 | 26 | — | 0480-tools-1.js |
| loadAR | 33599 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33602 | 4 | — | 0480-tools-1.js |
| arApi | 33608 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33615 | 3 | — | 0480-tools-1.js |
| loadTech | 33621 | 4 | — | 0480-tools-1.js |
| jsonOf | 33625 | 1 | — | 0480-tools-1.js |
| techApi | 33626 | 23 | — | 0480-tools-1.js |
| openTech | 33649 | 3 | — | 0480-tools-1.js |
| openToolLine | 33653 | 1 | — | 0480-tools-1.js |
| itKindOf | 33658 | 15 | — | 0480-tools-1.js |
| itWork | 33673 | 4 | — | 0480-tools-1.js |
| itPreview | 33678 | 8 | — | 0480-tools-1.js |
| itCommit | 33687 | 11 | — | 0480-tools-1.js |
| updateItBand | 33701 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33717 | 3 | — | 0480-tools-1.js |
| useTool | 33720 | 11 | — | 0480-tools-1.js |
| toolRow | 33731 | 5 | — | 0480-tools-1.js |
| openTools | 33736 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33802 | 2 | — | 0480-tools-1.js |
| PV | 33805 | 23 | — | 0480-tools-1.js |
| PHYS | 33830 | 144 | — | 0480-tools-1.js |
| sigDigits | 33975 | 8 | — | 0480-tools-1.js |
| sigRound | 33985 | 13 | — | 0480-tools-1.js |
| unitShow | 33999 | 1 | — | 0480-tools-1.js |
| supNum | 34000 | 1 | — | 0480-tools-1.js |
| unitDim | 34003 | 8 | — | 0480-tools-1.js |
| closedExpr | 34014 | 1 | — | 0480-tools-1.js |
| physValue | 34015 | 16 | — | 0480-tools-1.js |
| physParse | 34032 | 6 | — | 0480-tools-1.js |
| physSolve | 34044 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34091 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34288 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34289 | 1 | — | 0480-tools-1.js |
| prRng | 34292 | 5 | — | 0480-tools-1.js |
| prGcd | 34297 | 1 | — | 0480-tools-1.js |
| prQ | 34298 | 1 | — | 0480-tools-1.js |
| prQtext | 34299 | 1 | — | 0480-tools-1.js |
| prPoly | 34302 | 9 | — | 0480-tools-1.js |
| prMake | 34312 | 75 | — | 0480-tools-1.js |
| prSteps | 34388 | 1 | — | 0480-tools-1.js |
| prAsk | 34389 | 6 | — | 0480-tools-1.js |
| prAnswer | 34396 | 8 | — | 0480-tools-1.js |
| prParts | 34405 | 7 | — | 0480-tools-1.js |
| prJudge | 34413 | 23 | — | 0480-tools-1.js |
| prHint | 34437 | 11 | — | 0480-tools-1.js |
| prRedo | 34448 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34449 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34450 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34454 | 2 | — | 0480-tools-1.js |
| prIsIT | 34456 | 1 | — | 0480-tools-1.js |
| prSub | 34457 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34458 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34459 | 76 | — | 0480-tools-1.js |
| prAskIT | 34535 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34561 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34573 | 18 | — | 0480-tools-1.js |
| prHintIT | 34592 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34620 | 32 | — | 0480-tools-1.js |
| itGoName | 34768 | 6 | — | 0490-tools-2.js |
| itGo | 34774 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34779 | 23 | — | 0490-tools-2.js |
| openITIndex | 34802 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34816 | 13 | — | 0490-tools-2.js |
| prPrint | 34829 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34839 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34949 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35033 | 1 | — | 0490-tools-2.js |
| cardOf | 35042 | 1 | — | 0490-tools-2.js |
| levelName | 35043 | 1 | — | 0490-tools-2.js |
| openLearn | 35044 | 30 | — | 0490-tools-2.js |
| cardGraph | 35075 | 37 | — | 0490-tools-2.js |
| cardExample | 35116 | 18 | — | 0490-tools-2.js |
| cardSection | 35134 | 1 | — | 0490-tools-2.js |
| symLearned | 35151 | 1 | — | 0490-tools-2.js |
| symDictInto | 35152 | 25 | — | 0490-tools-2.js |
| symExample | 35181 | 7 | — | 0490-tools-2.js |
| symSlider | 35189 | 28 | — | 0490-tools-2.js |
| openSymCard | 35218 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35245 | 33 | — | 0490-tools-2.js |
| openCard | 35279 | 34 | — | 0490-tools-2.js |
| autoArgs | 35314 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35315 | 27 | — | 0490-tools-2.js |
| keyWhere | 35346 | 8 | — | 0490-tools-2.js |
| howShown | 35354 | 1 | — | 0490-tools-2.js |
| howGo | 35355 | 1 | — | 0490-tools-2.js |
| howRow | 35356 | 9 | — | 0490-tools-2.js |
| cardForLine | 35366 | 24 | — | 0490-tools-2.js |
| cardKeys | 35391 | 1 | — | 0490-tools-2.js |
| cardHow | 35396 | 7 | — | 0490-tools-2.js |
| lsE | 35404 | 1 | — | 0490-tools-2.js |
| lsS | 35405 | 1 | — | 0490-tools-2.js |
| ownText | 35407 | 1 | — | 0490-tools-2.js |
| lessonFill | 35418 | 10 | — | 0490-tools-2.js |
| prHow | 35430 | 1 | — | 0490-tools-2.js |
| unitSheet | 35433 | 10 | — | 0490-tools-2.js |
| newestLine | 35446 | 1 | — | 0490-tools-2.js |
| openToolId | 35447 | 1 | — | 0490-tools-2.js |
| open3dTry | 35448 | 7 | — | 0490-tools-2.js |
| needLine | 35455 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35456 | 36 | — | 0490-tools-2.js |
| openAppCard | 35492 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35511 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35516 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35524 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35536 | 8 | — | 0500-lists.js |
| openLists | 35544 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35568 | 2 | — | 0510-result-actions.js |
| copyActs | 35570 | 1 | — | 0510-result-actions.js |
| valueSheet | 35571 | 6 | — | 0510-result-actions.js |
| resultSheet | 35585 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35598 | 7 | — | 0510-result-actions.js |
| keepResult | 35612 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35787 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35995 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36038 | 1 | — | 0520-settings.js |
| updateChips | 36039 | 12 | — | 0520-settings.js |
| fitBar | 36059 | 6 | — | 0520-settings.js |
| fitEntry | 36084 | 27 | — | 0520-settings.js |
| fieldInSight | 36113 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36123 | 10 | — | 0520-settings.js |
| precisionOther | 36134 | 6 | — | 0520-settings.js |
| cycle | 36140 | 7 | — | 0520-settings.js |
| quickNow | 36151 | 1 | — | 0520-settings.js |
| quickSheet | 36152 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36174 | 6 | — | 0520-settings.js |
| saveSettings | 36185 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36203 | 5 | — | 0530-about.js |
| shareApp | 36209 | 6 | — | 0530-about.js |
| sendFeedback | 36217 | 9 | — | 0530-about.js |
| openAbout | 36226 | 51 | — | 0530-about.js |
| loadLicenses | 36278 | 10 | — | 0530-about.js |
| openLicenses | 36288 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36317 | 1 | — | 0540-pro.js |
| proPrompt | 36323 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36360 | 5 | — | 0540-pro.js |
| openTerms | 36368 | 1 | — | 0540-pro.js |
| cautionLine | 36374 | 4 | — | 0540-pro.js |
| joinSentences | 36379 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36384 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36396 | 1 | — | 0540-pro.js |
| PRO_LINE | 36398 | 24 | — | 0540-pro.js |
| PRO_INFO | 36423 | 32 | — | 0540-pro.js |
| proFeatures | 36459 | 7 | — | 0540-pro.js |
| proIco | 36489 | 6 | — | 0540-pro.js |
| freeFeatures | 36496 | 6 | — | 0540-pro.js |
| openPro | 36502 | 7 | — | 0540-pro.js |
| proStrip | 36513 | 18 | — | 0540-pro.js |
| fillPro | 36531 | 78 | — | 0540-pro.js |
| buyPro | 36609 | 4 | — | 0540-pro.js |
| restorePro | 36613 | 5 | — | 0540-pro.js |
| proChanged | 36619 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36635 | 30 | — | 0550-export.js |
| plainNumber | 36670 | 4 | — | 0550-export.js |
| clearHistImport | 36682 | 4 | histImport | 0550-export.js |
| importHistory | 36686 | 6 | histImport | 0550-export.js |
| csvContext | 36707 | 6 | — | 0550-export.js |
| readContext | 36713 | 13 | — | 0550-export.js |
| mapSnapshot | 36726 | 1 | — | 0550-export.js |
| fitFormOk | 36731 | 1 | — | 0550-export.js |
| histArith | 36732 | 1 | — | 0550-export.js |
| histValueOk | 36733 | 1 | — | 0550-export.js |
| saysExact | 36736 | 1 | — | 0550-export.js |
| keptValueOk | 36737 | 1 | — | 0550-export.js |
| histDec | 36745 | 1 | — | 0550-export.js |
| histKindCell | 36753 | 1 | — | 0550-export.js |
| histValueCell | 36761 | 1 | — | 0550-export.js |
| histSolFits | 36764 | 9 | — | 0550-export.js |
| histValueFits | 36776 | 21 | — | 0550-export.js |
| histToolFromFile | 36801 | 15 | — | 0550-export.js |
| exprForm | 36820 | 1 | — | 0550-export.js |
| histKeyExpr | 36821 | 1 | — | 0550-export.js |
| histFromComma | 36823 | 7 | — | 0550-export.js |
| histFromFile | 36834 | 6 | — | 0550-export.js |
| histExprFromFile | 36843 | 4 | — | 0550-export.js |
| histMinute | 36849 | 1 | — | 0550-export.js |
| histFileSame | 36862 | 23 | — | 0550-export.js |
| histAnswerKey | 36888 | 6 | — | 0550-export.js |
| histSameLine | 36897 | 2 | — | 0550-export.js |
| renumberRead | 36903 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36918 | 6 | — | 0550-export.js |
| parseHistoryFile | 36925 | 94 | — | 0550-export.js |
| histCsvKey | 37044 | 1 | — | 0550-export.js |
| readHistoryFile | 37053 | 85 | histPinned | 0550-export.js |
| historyFileText | 37142 | 1 | — | 0550-export.js |
| exportHistory | 37145 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37176 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37181 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37189 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37199 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37205 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37214 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37232 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37262 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37285 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37292 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37329 | 7 | — | 0570-back-pause.js |
| resetKeys | 37340 | 5 | — | 0570-back-pause.js |
| resetSheet | 37345 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37370 | 12 | — | 0570-back-pause.js |
| undoReady | 37384 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37388 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37390 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37393 | 7 | — | 0570-back-pause.js |
| resetAll | 37400 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37430 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37439 | 23 | — | 0570-back-pause.js |
| defsOf | 37462 | 1 | — | 0570-back-pause.js |
| namesGone | 37464 | 10 | — | 0570-back-pause.js |
| putBackLater | 37477 | 7 | — | 0570-back-pause.js |
| lostSheet | 37486 | 10 | — | 0570-back-pause.js |
| resetUndo | 37496 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37557 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37566 | 4 | — | 0570-back-pause.js |
| plainObj | 37570 | 1 | — | 0570-back-pause.js |
| keptInner | 37572 | 1 | — | 0570-back-pause.js |
| nameOk | 37574 | 1 | — | 0570-back-pause.js |
| textOk | 37575 | 1 | — | 0570-back-pause.js |
| defVarOk | 37576 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37577 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37580 | 2 | — | 0570-back-pause.js |
| backupValue | 37583 | 57 | — | 0570-back-pause.js |
| backupCheck | 37643 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37692 | 4 | — | 0570-back-pause.js |
| utf8Size | 37717 | 10 | — | 0570-back-pause.js |
| megabytes | 37727 | 1 | — | 0570-back-pause.js |
| groupedInt | 37728 | 1 | — | 0570-back-pause.js |
| backupOver | 37730 | 35 | — | 0570-back-pause.js |
| backupData | 37766 | 24 | — | 0570-back-pause.js |
| backupExport | 37790 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37827 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37841 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37859 | 13 | — | 0570-back-pause.js |
| backupArrived | 37873 | 7 | — | 0570-back-pause.js |
| backupSheet | 37881 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37911 | 1 | — | 0570-back-pause.js |
| defineEach | 37913 | 13 | — | 0570-back-pause.js |
| backupApply | 37926 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37977 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37978 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38011 | 3 | — | 0580-boot.js |
| activeSkin | 38014 | 1 | — | 0580-boot.js |
| skinFace | 38016 | 6 | — | 0580-boot.js |
| openSettingAt | 38023 | 8 | — | 0580-boot.js |
| openThemes | 38032 | 5 | — | 0580-boot.js |
| closeSkinTip | 38042 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38043 | 21 | skinTip | 0580-boot.js |
| tellBars | 38067 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38077 | 7 | — | 0580-boot.js |
| addKeyHint | 38085 | 4 | — | 0580-boot.js |
| syncKeyHints | 38089 | 6 | — | 0580-boot.js |
| fitKeyHints | 38097 | 13 | — | 0580-boot.js |
| applyTheme | 38111 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38142 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38167 | 19 | — | 0580-boot.js |
| chooseLanguage | 38189 | 5 | — | 0580-boot.js |
| langAutoLabel | 38195 | 5 | — | 0580-boot.js |
| langAutoNote | 38200 | 1 | — | 0580-boot.js |
| setLanguage | 38201 | 25 | — | 0580-boot.js |
| boot | 38250 | 29 | — | 0580-boot.js |
| startupMark | 38284 | 8 | — | 0580-boot.js |
| startEngine | 38292 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
