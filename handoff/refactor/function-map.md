# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,348、ページの関数の一番上の関数 1,732、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24233 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32260 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31287 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25649 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5499 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23977 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33016 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27091 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29102 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14335 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35786 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17685 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26304 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23062 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9382 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34090 | 189 | tools | 0480-tools-1.js |
| build3d | 20370 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22055 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21140 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17908 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22854 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11803 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30887 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27460 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17164 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33829 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17428 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18472 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4936 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15038 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11972 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29336 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11124 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27641 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8498 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27754 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31160 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13077 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37975 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5428 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5428 | 3 | 2 | commit, commitWork |
| skinTip | 38040 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5428 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12461 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13077 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36678 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28528 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36192 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5428 | 2 | 1 | commitWork |
| flashTimer | 5792 | 2 | 1 | flashRecorded |
| iRad | 15444 | 2 | 1 | computeCurveSolid |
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
| insertText | 7981 | 1 | — | 0120-giac-3.js |
| wrapValue | 7982 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7985 | 7 | — | 0120-giac-3.js |
| roundHowText | 7993 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7999 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8005 | 1 | — | 0120-giac-3.js |
| sureZeros | 8010 | 5 | — | 0120-giac-3.js |
| farFrom | 8016 | 8 | — | 0120-giac-3.js |
| halfUlp | 8025 | 1 | — | 0120-giac-3.js |
| keptValue | 8033 | 10 | — | 0120-giac-3.js |
| applyUnc | 8045 | 1 | — | 0120-giac-3.js |
| settlePM | 8050 | 1 | — | 0120-giac-3.js |
| settleUnc | 8055 | 23 | — | 0120-giac-3.js |
| pmRight | 8095 | 1 | — | 0120-giac-3.js |
| lossKind | 8096 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8111 | 1 | — | 0120-giac-3.js |
| lossFound | 8115 | 18 | — | 0120-giac-3.js |
| settleLoss | 8135 | 35 | — | 0120-giac-3.js |
| lossPreview | 8172 | 6 | — | 0120-giac-3.js |
| decParts | 8180 | 1 | — | 0120-giac-3.js |
| sigDigits | 8182 | 1 | — | 0120-giac-3.js |
| roundSig | 8184 | 1 | — | 0120-giac-3.js |
| decAgree | 8186 | 1 | — | 0120-giac-3.js |
| curPrecision | 8188 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8192 | 1 | — | 0120-giac-3.js |
| ansBack | 8208 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8226 | 1 | — | 0120-giac-3.js |
| bigGet | 8232 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8235 | 1 | — | 0120-giac-3.js |
| bigTried | 8236 | 1 | — | 0120-giac-3.js |
| hpGet | 8237 | 1 | — | 0120-giac-3.js |
| selUnc | 8241 | 5 | — | 0120-giac-3.js |
| lineUsable | 8247 | 1 | — | 0120-giac-3.js |
| refApprox | 8249 | 7 | — | 0120-giac-3.js |
| refineRefs | 8260 | 36 | — | 0120-giac-3.js |
| askExact | 8302 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8310 | 10 | — | 0120-giac-3.js |
| knowSure | 8322 | 26 | — | 0120-giac-3.js |
| sureRefs | 8349 | 6 | — | 0120-giac-3.js |
| lineAgain | 8360 | 1 | — | 0120-giac-3.js |
| ungrouped | 8361 | 1 | — | 0120-giac-3.js |
| bigExact | 8362 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8403 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8415 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8421 | 4 | — | 0120-giac-3.js |
| insertResult | 8426 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8465 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8474 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8476 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8482 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8483 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8491 | 1 | — | 0120-giac-3.js |
| renderHistory | 8499 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8538 | 4 | — | 0120-giac-3.js |
| drawOlder | 8542 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8557 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8561 | 12 | — | 0120-giac-3.js |
| historyItem | 8574 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8637 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8663 | 16 | — | 0120-giac-3.js |
| oneItems | 8686 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8687 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8688 | 11 | — | 0120-giac-3.js |
| oneLines | 8699 | 14 | — | 0120-giac-3.js |
| edgeFade | 8715 | 6 | — | 0120-giac-3.js |
| fadeSel | 8725 | 1 | — | 0120-giac-3.js |
| fadesIn | 8726 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8739 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8751 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8782 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8834 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8835 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8843 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8878 | 1 | — | 0120-giac-3.js |
| historyMenu | 8879 | 93 | — | 0120-giac-3.js |
| functionOfX | 8975 | 8 | — | 0120-giac-3.js |
| outerParens | 8984 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9003 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9062 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9072 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9082 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9095 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9100 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9112 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9114 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9127 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9130 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9150 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9156 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9157 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9164 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9194 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9195 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9199 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9217 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9335 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9382 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9573 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9635 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9670 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9691 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10805 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10819 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10822 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10828 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10829 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10846 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10850 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10851 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10863 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10873 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10935 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10975 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11108 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11150 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11157 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11158 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11170 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11171 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11172 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11173 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11179 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11205 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11216 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11230 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11298 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11340 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11349 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11358 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11367 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11377 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11393 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11401 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11407 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11423 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11428 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11440 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11441 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11443 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11446 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11452 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11465 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11466 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11468 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11475 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11493 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11504 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11509 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11523 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11539 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11546 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11554 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11555 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11604 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11606 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11653 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11671 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11679 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11700 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11701 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11714 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11730 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11764 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11778 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11785 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11786 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11798 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11803 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11964 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11974 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11992 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12001 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12022 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12028 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12049 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12055 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12065 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12080 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12112 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12117 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12156 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12186 | 4 | — | 0150-a-line-of-the.js |
| layers | 12190 | 17 | — | 0150-a-line-of-the.js |
| panel | 12209 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12254 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12329 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12337 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12354 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12405 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12435 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12462 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12467 | 14 | — | 0160-examples.js |
| runStarter | 12481 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12491 | 1 | — | 0160-examples.js |
| useExample | 12633 | 4 | — | 0160-examples.js |
| openExamples | 12637 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12673 | 8 | — | 0170-catalogs.js |
| readCatalog | 12681 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12719 | 7 | — | 0170-catalogs.js |
| catName | 12763 | 1 | — | 0170-catalogs.js |
| openCatalog | 12916 | 68 | — | 0170-catalogs.js |
| localName | 12989 | 8 | — | 0170-catalogs.js |
| catalogRow | 12997 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13037 | 6 | — | 0170-catalogs.js |
| argSep | 13045 | 1 | — | 0170-catalogs.js |
| syntaxText | 13046 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13057 | 4 | — | 0170-catalogs.js |
| useItem | 13061 | 5 | — | 0170-catalogs.js |
| unitText | 13103 | 5 | — | 0170-catalogs.js |
| loadSugData | 13108 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13115 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13143 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13159 | 15 | — | 0170-catalogs.js |
| unitsIn | 13176 | 14 | — | 0170-catalogs.js |
| unitNote | 13190 | 1 | — | 0170-catalogs.js |
| conversionChips | 13229 | 13 | — | 0170-catalogs.js |
| nameChips | 13244 | 40 | — | 0170-catalogs.js |
| unitCategory | 13285 | 4 | — | 0170-catalogs.js |
| showSuggest | 13289 | 11 | — | 0170-catalogs.js |
| applySuggest | 13301 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13328 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13370 | 62 | — | 0170-catalogs.js |
| argContext | 13438 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13456 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13493 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13525 | 1 | — | 0180-plot.js |
| topParts | 13527 | 12 | — | 0180-plot.js |
| topEquals | 13540 | 9 | — | 0180-plot.js |
| polarText | 13550 | 1 | — | 0180-plot.js |
| lineItems | 13552 | 28 | — | 0180-plot.js |
| equal2dKey | 13584 | 1 | — | 0180-plot.js |
| equal2dFor | 13585 | 9 | — | 0180-plot.js |
| plotItems | 13594 | 7 | — | 0180-plot.js |
| itemDefines | 13604 | 1 | — | 0180-plot.js |
| boxKind | 13619 | 1 | — | 0180-plot.js |
| tRange | 13621 | 1 | — | 0180-plot.js |
| sampleCurve | 13623 | 28 | — | 0180-plot.js |
| marchCells | 13653 | 48 | — | 0180-plot.js |
| gridAxis | 13701 | 1 | — | 0180-plot.js |
| computeImplicit | 13703 | 50 | — | 0180-plot.js |
| implicitWindow | 13754 | 8 | — | 0180-plot.js |
| shownExpr | 13765 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13777 | 1 | — | 0190-sliders.js |
| fkLetters | 13780 | 4 | — | 0190-sliders.js |
| sliderLetters | 13784 | 10 | — | 0190-sliders.js |
| withSliders | 13795 | 4 | — | 0190-sliders.js |
| sliderOf | 13802 | 9 | — | 0190-sliders.js |
| sliderSet | 13811 | 5 | — | 0190-sliders.js |
| sliderValues | 13816 | 5 | — | 0190-sliders.js |
| sliderShown | 13821 | 1 | — | 0190-sliders.js |
| sliderBox | 13824 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13952 | 22 | — | 0190-sliders.js |
| sliderGif | 13976 | 39 | — | 0190-sliders.js |
| frameWithBand | 14016 | 12 | — | 0190-sliders.js |
| closedCurve | 14030 | 6 | — | 0190-sliders.js |
| selfCrossings | 14042 | 35 | — | 0190-sliders.js |
| crossesItself | 14077 | 40 | — | 0190-sliders.js |
| polarCover | 14126 | 42 | — | 0190-sliders.js |
| overlapShare | 14168 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14208 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14239 | 1 | — | 0190-sliders.js |
| curveValue | 14240 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14261 | 23 | — | 0190-sliders.js |
| computeCurves | 14284 | 12 | — | 0190-sliders.js |
| curvesBox | 14297 | 8 | — | 0190-sliders.js |
| drawCurves | 14305 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14325 | 10 | — | 0190-sliders.js |
| openPlot | 14335 | 212 | — | 0190-sliders.js |
| openPlotWith | 14555 | 30 | — | 0190-sliders.js |
| askEngine | 14590 | 4 | — | 0190-sliders.js |
| askNumber | 14599 | 4 | — | 0190-sliders.js |
| askText | 14605 | 1 | — | 0190-sliders.js |
| withoutC | 14609 | 8 | — | 0190-sliders.js |
| applyPending | 14618 | 45 | — | 0190-sliders.js |
| compute | 14663 | 98 | — | 0190-sliders.js |
| autoView | 14761 | 50 | — | 0190-sliders.js |
| ctlRoom | 14812 | 4 | — | 0190-sliders.js |
| withoutRoom | 14817 | 5 | — | 0190-sliders.js |
| gifRoom | 14823 | 5 | — | 0190-sliders.js |
| niceStep | 14828 | 6 | — | 0190-sliders.js |
| fmt | 14835 | 7 | — | 0190-sliders.js |
| gridValues | 14844 | 8 | — | 0190-sliders.js |
| viewOk | 14853 | 4 | — | 0190-sliders.js |
| draw | 14857 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14968 | 27 | — | 0190-sliders.js |
| shortValue | 14997 | 10 | — | 0190-sliders.js |
| zoom | 15007 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15038 | 134 | — | 0190-sliders.js |
| showPoint | 15172 | 22 | — | 0190-sliders.js |
| setItems | 15195 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15227 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15275 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15276 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15281 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15297 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15301 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15302 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15317 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15346 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15356 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15381 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15454 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15465 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15476 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15486 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15512 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15530 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15554 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15566 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15578 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15588 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15608 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15631 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15641 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15655 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15683 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15689 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15704 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15714 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15734 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15757 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15763 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15770 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15792 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15823 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15829 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15839 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15871 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15891 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15893 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15903 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15921 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15930 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15946 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15958 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15971 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15973 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15978 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15984 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15985 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15987 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15988 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15995 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16005 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16013 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16065 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16070 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16078 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16093 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16125 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16193 | 62 | — | 0230-area.js |
| syncAreaBox | 16256 | 8 | — | 0230-area.js |
| setAreaOpen | 16266 | 11 | — | 0230-area.js |
| revToggled | 16279 | 11 | — | 0230-area.js |
| revFailed | 16298 | 6 | — | 0230-area.js |
| revLit | 16304 | 1 | — | 0230-area.js |
| revTo3d | 16305 | 25 | — | 0230-area.js |
| revHint | 16332 | 13 | — | 0230-area.js |
| revReady | 16347 | 7 | — | 0230-area.js |
| buildShapes | 16358 | 27 | — | 0230-area.js |
| buildShapes2d | 16385 | 1 | — | 0230-area.js |
| drawShape2d | 16388 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16400 | 23 | — | 0230-area.js |
| areaG | 16423 | 1 | — | 0230-area.js |
| areaTyped | 16427 | 1 | — | 0230-area.js |
| areaPairChanged | 16428 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16500 | 16 | — | 0230-area.js |
| findCrossings | 16520 | 44 | — | 0230-area.js |
| crossingsOver | 16567 | 12 | — | 0230-area.js |
| niceNumber | 16581 | 14 | — | 0230-area.js |
| short | 16595 | 1 | — | 0230-area.js |
| splitRoots | 16597 | 8 | — | 0230-area.js |
| computeArea | 16608 | 11 | — | 0230-area.js |
| areaNotDrawn | 16620 | 10 | — | 0230-area.js |
| areaKey | 16631 | 4 | — | 0230-area.js |
| showAreaMode | 16635 | 7 | — | 0230-area.js |
| setAreaMode | 16642 | 11 | — | 0230-area.js |
| revealArea | 16654 | 9 | — | 0230-area.js |
| computeAreaOnly | 16664 | 95 | — | 0230-area.js |
| seriesY | 16761 | 11 | — | 0230-area.js |
| drawArea | 16772 | 88 | — | 0230-area.js |
| fmtK | 16861 | 5 | — | 0230-area.js |
| revState | 16867 | 4 | — | 0230-area.js |
| revUndoable | 16871 | 12 | — | 0230-area.js |
| revRestore | 16883 | 7 | — | 0230-area.js |
| revOpen | 16891 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16910 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16911 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16913 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16918 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16930 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16933 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16946 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16961 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17010 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17017 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17024 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17035 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17058 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17079 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17093 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17103 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17107 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17162 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17164 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17310 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17337 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17428 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17574 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17606 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17619 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17635 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17636 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17638 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17650 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17663 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17670 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17674 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17685 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17891 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17908 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18074 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18092 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18095 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18119 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18139 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18146 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18171 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18184 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18250 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18363 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18398 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18411 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18441 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18463 | 1 | — | 0260-volume.js |
| shapeTo3d | 18465 | 7 | — | 0260-volume.js |
| buildVolume3d | 18472 | 143 | — | 0260-volume.js |
| volumeAuto | 18617 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18629 | 6 | — | 0260-volume.js |
| drawSphere | 18637 | 26 | — | 0260-volume.js |
| clearVolume | 18664 | 8 | — | 0260-volume.js |
| setVolumeShade | 18674 | 15 | — | 0260-volume.js |
| solidNow | 18697 | 7 | — | 0260-volume.js |
| showSolidValues | 18704 | 17 | — | 0260-volume.js |
| solidRefresh | 18722 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18727 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18734 | 30 | — | 0260-volume.js |
| volumeSetup | 18765 | 10 | — | 0260-volume.js |
| realRegion | 18785 | 10 | — | 0260-volume.js |
| findRealRegion | 18795 | 58 | — | 0260-volume.js |
| signChanges | 18854 | 9 | — | 0260-volume.js |
| polar | 18863 | 1 | — | 0260-volume.js |
| regionExpr | 18866 | 6 | — | 0260-volume.js |
| regionNumeric | 18874 | 10 | — | 0260-volume.js |
| regionDigits | 18885 | 1 | — | 0260-volume.js |
| regionExact | 18891 | 1 | — | 0260-volume.js |
| regionIntegral | 18894 | 8 | — | 0260-volume.js |
| aboutValue | 18903 | 1 | — | 0260-volume.js |
| computeVolume | 18906 | 32 | — | 0260-volume.js |
| encOffer | 18941 | 9 | — | 0260-volume.js |
| computeSurface | 18952 | 71 | — | 0260-volume.js |
| encD | 19046 | 1 | — | 0260-volume.js |
| encGrid | 19048 | 5 | — | 0260-volume.js |
| encParts | 19054 | 22 | — | 0260-volume.js |
| encEdge | 19078 | 14 | — | 0260-volume.js |
| nearSimples | 19093 | 12 | — | 0260-volume.js |
| nearSimple | 19105 | 1 | — | 0260-volume.js |
| shiftSq | 19107 | 1 | — | 0260-volume.js |
| encValues | 19109 | 1 | — | 0260-volume.js |
| encRound | 19111 | 39 | — | 0260-volume.js |
| encRect | 19152 | 33 | — | 0260-volume.js |
| encSum | 19187 | 28 | — | 0260-volume.js |
| encNumeric | 19217 | 6 | — | 0260-volume.js |
| encText | 19224 | 12 | — | 0260-volume.js |
| encExpr | 19238 | 13 | — | 0260-volume.js |
| encIntegral | 19253 | 20 | — | 0260-volume.js |
| encRegion | 19276 | 34 | — | 0260-volume.js |
| computeEnclosed | 19311 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19401 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19402 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19415 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19427 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19448 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19450 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19550 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19623 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19640 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19640 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19642 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19650 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19665 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19673 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19679 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19714 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19724 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19736 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19820 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19826 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19835 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19914 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19916 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19925 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19950 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19981 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20047 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20067 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20080 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20091 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20092 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20098 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20156 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20157 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20157 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20158 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20159 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20160 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20161 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20198 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20213 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20219 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20243 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20252 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20287 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20294 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20297 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20304 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20322 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20329 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20357 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20364 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20369 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20370 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20558 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20571 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20621 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20629 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20645 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20679 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20697 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20698 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20705 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20711 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20723 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20728 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20743 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20762 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20783 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20833 | 10 | — | 0290-3d-plot-1.js |
| labText | 20844 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20847 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20848 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20859 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20874 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20879 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20898 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20913 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20942 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20944 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20946 | 1 | — | 0290-3d-plot-1.js |
| digits | 20948 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20958 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20962 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20969 | 29 | — | 0290-3d-plot-1.js |
| digText | 20999 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21008 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21010 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21012 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21016 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21028 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21108 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21117 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21133 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21140 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21313 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21340 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21369 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21390 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21402 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21415 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21428 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21486 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21489 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21518 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21596 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21627 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21668 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21713 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21720 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21726 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21735 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21740 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21746 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21747 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21748 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21752 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21753 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21754 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21762 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21814 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21838 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21895 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21925 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21958 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21982 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21989 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22048 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22055 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22266 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22285 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22328 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22331 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22332 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22334 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22338 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22344 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22459 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22508 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22528 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22663 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22676 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22733 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22854 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23019 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23062 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23263 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23284 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23286 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23297 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23316 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23347 | 1 | — | 0310-3d-plot-3.js |
| pp | 23349 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23352 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23359 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23369 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23376 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23414 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23454 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23462 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23469 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23499 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23501 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23508 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23525 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23539 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23614 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23729 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23799 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23828 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23881 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23906 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23965 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23977 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24229 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24233 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25020 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25033 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25054 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25085 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25305 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25306 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25308 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25317 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25318 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25320 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25323 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25324 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25330 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25341 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25342 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25355 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25388 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25402 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25422 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25445 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25469 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25489 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25506 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25511 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25517 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25531 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25532 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25549 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25575 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25586 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25610 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25623 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25649 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26189 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26195 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26197 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26216 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26274 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26278 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26284 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26292 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26304 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26506 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26568 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26571 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26574 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26575 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26576 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26602 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26609 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26621 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26630 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26650 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26673 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26679 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26683 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26702 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26740 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26784 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26818 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26820 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26821 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26827 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26829 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26841 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26854 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26866 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26877 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26896 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26909 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26931 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26938 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26950 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26955 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27000 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27028 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27043 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27091 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27311 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27336 | 14 | — | 0380-user-definitions.js |
| noteNames | 27351 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27370 | 8 | — | 0380-user-definitions.js |
| noArgument | 27379 | 1 | — | 0380-user-definitions.js |
| savedForm | 27381 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27386 | 30 | — | 0380-user-definitions.js |
| renameDef | 27420 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27431 | 5 | — | 0380-user-definitions.js |
| defsNow | 27437 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27443 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27459 | 1 | — | 0380-user-definitions.js |
| openDefs | 27460 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27615 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27623 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27642 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27670 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27680 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27681 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27690 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27701 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27711 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27755 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27776 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27788 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27801 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27814 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27815 | 28 | — | 0400-history-search-selection.js |
| selKey | 27848 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27849 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27873 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27898 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27906 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27935 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27943 | 12 | — | 0400-history-search-selection.js |
| selMore | 27955 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28028 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28033 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28045 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28046 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28062 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28071 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28101 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28115 | 7 | — | 0410-memory-keys.js |
| showMemory | 28122 | 10 | — | 0410-memory-keys.js |
| memOp | 28138 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28157 | 1 | — | 0410-memory-keys.js |
| memRecall | 28166 | 3 | — | 0410-memory-keys.js |
| memAdd | 28171 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28240 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28257 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28262 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28279 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28289 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28295 | 5 | — | 0420-what-is-new.js |
| closeNews | 28302 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28303 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28359 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28382 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28383 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28386 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28397 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28399 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28428 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28438 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28443 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28452 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28502 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28504 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28520 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28529 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28538 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28556 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28578 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28596 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28605 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28622 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28625 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28631 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28640 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28650 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28661 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28686 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28690 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28697 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28718 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28719 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28733 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28739 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28745 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28760 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28864 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28871 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28899 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28905 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28914 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28921 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28928 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28930 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28936 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28941 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28946 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28947 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28948 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28957 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28962 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28973 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28980 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29004 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29007 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29024 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29055 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29062 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29065 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29068 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29072 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29083 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29102 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29321 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29339 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29341 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29349 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29352 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29361 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29368 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29375 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29403 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29404 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29408 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29420 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29434 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29496 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29529 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29617 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29630 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29667 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29669 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29671 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29674 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29681 | 1 | — | 0440-everyday-calculations.js |
| grown | 29684 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29686 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29765 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29767 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29806 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29813 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29815 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29816 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29818 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29818 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29820 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29822 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29825 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29829 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29829 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29831 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29832 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29833 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29835 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29837 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29850 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29854 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29855 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29859 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29918 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29928 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29938 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30036 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30110 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30159 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30236 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30276 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30282 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30340 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30347 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30349 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30369 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30371 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30373 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30376 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30377 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30423 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30442 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30448 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30454 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30503 | 4 | — | 0450-conversion.js |
| fuelTo | 30507 | 1 | — | 0450-conversion.js |
| fuelFrom | 30508 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30511 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30530 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30532 | 5 | — | 0460-statistics-1.js |
| statNum | 30538 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30553 | 5 | — | 0460-statistics-1.js |
| statVal | 30562 | 4 | — | 0460-statistics-1.js |
| statPlain | 30574 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30585 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30597 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30609 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30622 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30629 | 4 | — | 0460-statistics-1.js |
| statMedian | 30639 | 1 | — | 0460-statistics-1.js |
| statSum | 30643 | 5 | — | 0460-statistics-1.js |
| statOne | 30649 | 17 | — | 0460-statistics-1.js |
| allSame | 30669 | 1 | — | 0460-statistics-1.js |
| statLine | 30672 | 17 | — | 0460-statistics-1.js |
| statR2 | 30691 | 10 | — | 0460-statistics-1.js |
| statModels | 30702 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30819 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30833 | 1 | — | 0460-statistics-1.js |
| notePut | 30834 | 1 | — | 0460-statistics-1.js |
| noteSum | 30835 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30836 | 21 | — | 0460-statistics-1.js |
| slipKey | 30885 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30887 | 155 | — | 0460-statistics-1.js |
| importDecode | 31057 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31074 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31095 | 7 | — | 0460-statistics-1.js |
| importParse | 31103 | 33 | — | 0460-statistics-1.js |
| importFailText | 31136 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31147 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31162 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31237 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31261 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31267 | 2 | — | 0460-statistics-1.js |
| noteWord | 31271 | 1 | — | 0460-statistics-1.js |
| noteUses | 31273 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31287 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31965 | 9 | — | 0460-statistics-1.js |
| DISTS | 31975 | 7 | — | 0460-statistics-1.js |
| distCheck | 31984 | 7 | — | 0460-statistics-1.js |
| distPdf | 31992 | 14 | — | 0460-statistics-1.js |
| distMoments | 32027 | 7 | — | 0470-statistics-2.js |
| distRange | 32034 | 8 | — | 0470-statistics-2.js |
| distExpr | 32048 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32065 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32108 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32136 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32152 | 8 | — | 0470-statistics-2.js |
| tickNum | 32160 | 1 | — | 0470-statistics-2.js |
| binStep | 32164 | 10 | — | 0470-statistics-2.js |
| statPoly | 32175 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32196 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32198 | 1 | — | 0470-statistics-2.js |
| statsNow | 32204 | 1 | — | 0470-statistics-2.js |
| statsWith | 32211 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32223 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32246 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32260 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 33002 | 5 | — | 0470-statistics-2.js |
| convertPane | 33009 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33016 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33452 | 1 | — | 0480-tools-1.js |
| toolMatches | 33453 | 6 | — | 0480-tools-1.js |
| toolTexts | 33464 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33477 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33486 | 4 | — | 0480-tools-1.js |
| toolMoment | 33495 | 1 | — | 0480-tools-1.js |
| toolCopy | 33496 | 1 | — | 0480-tools-1.js |
| toolKeep | 33497 | 1 | — | 0480-tools-1.js |
| toolMemo | 33499 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33500 | 1 | — | 0480-tools-1.js |
| itApi | 33501 | 8 | — | 0480-tools-1.js |
| loadCAD | 33510 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33516 | 4 | — | 0480-tools-1.js |
| cadApi | 33520 | 12 | — | 0480-tools-1.js |
| openCAD | 33532 | 4 | — | 0480-tools-1.js |
| pickCad | 33538 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33563 | 8 | — | 0480-tools-1.js |
| cadArrived | 33571 | 26 | — | 0480-tools-1.js |
| loadAR | 33598 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33601 | 4 | — | 0480-tools-1.js |
| arApi | 33607 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33614 | 3 | — | 0480-tools-1.js |
| loadTech | 33620 | 4 | — | 0480-tools-1.js |
| jsonOf | 33624 | 1 | — | 0480-tools-1.js |
| techApi | 33625 | 23 | — | 0480-tools-1.js |
| openTech | 33648 | 3 | — | 0480-tools-1.js |
| openToolLine | 33652 | 1 | — | 0480-tools-1.js |
| itKindOf | 33657 | 15 | — | 0480-tools-1.js |
| itWork | 33672 | 4 | — | 0480-tools-1.js |
| itPreview | 33677 | 8 | — | 0480-tools-1.js |
| itCommit | 33686 | 11 | — | 0480-tools-1.js |
| updateItBand | 33700 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33716 | 3 | — | 0480-tools-1.js |
| useTool | 33719 | 11 | — | 0480-tools-1.js |
| toolRow | 33730 | 5 | — | 0480-tools-1.js |
| openTools | 33735 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33801 | 2 | — | 0480-tools-1.js |
| PV | 33804 | 23 | — | 0480-tools-1.js |
| PHYS | 33829 | 144 | — | 0480-tools-1.js |
| sigDigits | 33974 | 8 | — | 0480-tools-1.js |
| sigRound | 33984 | 13 | — | 0480-tools-1.js |
| unitShow | 33998 | 1 | — | 0480-tools-1.js |
| supNum | 33999 | 1 | — | 0480-tools-1.js |
| unitDim | 34002 | 8 | — | 0480-tools-1.js |
| closedExpr | 34013 | 1 | — | 0480-tools-1.js |
| physValue | 34014 | 16 | — | 0480-tools-1.js |
| physParse | 34031 | 6 | — | 0480-tools-1.js |
| physSolve | 34043 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34090 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34287 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34288 | 1 | — | 0480-tools-1.js |
| prRng | 34291 | 5 | — | 0480-tools-1.js |
| prGcd | 34296 | 1 | — | 0480-tools-1.js |
| prQ | 34297 | 1 | — | 0480-tools-1.js |
| prQtext | 34298 | 1 | — | 0480-tools-1.js |
| prPoly | 34301 | 9 | — | 0480-tools-1.js |
| prMake | 34311 | 75 | — | 0480-tools-1.js |
| prSteps | 34387 | 1 | — | 0480-tools-1.js |
| prAsk | 34388 | 6 | — | 0480-tools-1.js |
| prAnswer | 34395 | 8 | — | 0480-tools-1.js |
| prParts | 34404 | 7 | — | 0480-tools-1.js |
| prJudge | 34412 | 23 | — | 0480-tools-1.js |
| prHint | 34436 | 11 | — | 0480-tools-1.js |
| prRedo | 34447 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34448 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34449 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34453 | 2 | — | 0480-tools-1.js |
| prIsIT | 34455 | 1 | — | 0480-tools-1.js |
| prSub | 34456 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34457 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34458 | 76 | — | 0480-tools-1.js |
| prAskIT | 34534 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34560 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34572 | 18 | — | 0480-tools-1.js |
| prHintIT | 34591 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34619 | 32 | — | 0480-tools-1.js |
| itGoName | 34767 | 6 | — | 0490-tools-2.js |
| itGo | 34773 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34778 | 23 | — | 0490-tools-2.js |
| openITIndex | 34801 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34815 | 13 | — | 0490-tools-2.js |
| prPrint | 34828 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34838 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34948 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35032 | 1 | — | 0490-tools-2.js |
| cardOf | 35041 | 1 | — | 0490-tools-2.js |
| levelName | 35042 | 1 | — | 0490-tools-2.js |
| openLearn | 35043 | 30 | — | 0490-tools-2.js |
| cardGraph | 35074 | 37 | — | 0490-tools-2.js |
| cardExample | 35115 | 18 | — | 0490-tools-2.js |
| cardSection | 35133 | 1 | — | 0490-tools-2.js |
| symLearned | 35150 | 1 | — | 0490-tools-2.js |
| symDictInto | 35151 | 25 | — | 0490-tools-2.js |
| symExample | 35180 | 7 | — | 0490-tools-2.js |
| symSlider | 35188 | 28 | — | 0490-tools-2.js |
| openSymCard | 35217 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35244 | 33 | — | 0490-tools-2.js |
| openCard | 35278 | 34 | — | 0490-tools-2.js |
| autoArgs | 35313 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35314 | 27 | — | 0490-tools-2.js |
| keyWhere | 35345 | 8 | — | 0490-tools-2.js |
| howShown | 35353 | 1 | — | 0490-tools-2.js |
| howGo | 35354 | 1 | — | 0490-tools-2.js |
| howRow | 35355 | 9 | — | 0490-tools-2.js |
| cardForLine | 35365 | 24 | — | 0490-tools-2.js |
| cardKeys | 35390 | 1 | — | 0490-tools-2.js |
| cardHow | 35395 | 7 | — | 0490-tools-2.js |
| lsE | 35403 | 1 | — | 0490-tools-2.js |
| lsS | 35404 | 1 | — | 0490-tools-2.js |
| ownText | 35406 | 1 | — | 0490-tools-2.js |
| lessonFill | 35417 | 10 | — | 0490-tools-2.js |
| prHow | 35429 | 1 | — | 0490-tools-2.js |
| unitSheet | 35432 | 10 | — | 0490-tools-2.js |
| newestLine | 35445 | 1 | — | 0490-tools-2.js |
| openToolId | 35446 | 1 | — | 0490-tools-2.js |
| open3dTry | 35447 | 7 | — | 0490-tools-2.js |
| needLine | 35454 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35455 | 36 | — | 0490-tools-2.js |
| openAppCard | 35491 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35510 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35515 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35523 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35535 | 8 | — | 0500-lists.js |
| openLists | 35543 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35567 | 2 | — | 0510-result-actions.js |
| copyActs | 35569 | 1 | — | 0510-result-actions.js |
| valueSheet | 35570 | 6 | — | 0510-result-actions.js |
| resultSheet | 35584 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35597 | 7 | — | 0510-result-actions.js |
| keepResult | 35611 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35786 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35994 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36037 | 1 | — | 0520-settings.js |
| updateChips | 36038 | 12 | — | 0520-settings.js |
| fitBar | 36058 | 6 | — | 0520-settings.js |
| fitEntry | 36083 | 27 | — | 0520-settings.js |
| fieldInSight | 36112 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36122 | 10 | — | 0520-settings.js |
| precisionOther | 36133 | 6 | — | 0520-settings.js |
| cycle | 36139 | 7 | — | 0520-settings.js |
| quickNow | 36150 | 1 | — | 0520-settings.js |
| quickSheet | 36151 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36173 | 6 | — | 0520-settings.js |
| saveSettings | 36184 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36202 | 5 | — | 0530-about.js |
| shareApp | 36208 | 6 | — | 0530-about.js |
| sendFeedback | 36216 | 9 | — | 0530-about.js |
| openAbout | 36225 | 51 | — | 0530-about.js |
| loadLicenses | 36277 | 10 | — | 0530-about.js |
| openLicenses | 36287 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36316 | 1 | — | 0540-pro.js |
| proPrompt | 36322 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36359 | 5 | — | 0540-pro.js |
| openTerms | 36367 | 1 | — | 0540-pro.js |
| cautionLine | 36373 | 4 | — | 0540-pro.js |
| joinSentences | 36378 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36383 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36395 | 1 | — | 0540-pro.js |
| PRO_LINE | 36397 | 24 | — | 0540-pro.js |
| PRO_INFO | 36422 | 32 | — | 0540-pro.js |
| proFeatures | 36458 | 7 | — | 0540-pro.js |
| proIco | 36488 | 6 | — | 0540-pro.js |
| freeFeatures | 36495 | 6 | — | 0540-pro.js |
| openPro | 36501 | 7 | — | 0540-pro.js |
| proStrip | 36512 | 18 | — | 0540-pro.js |
| fillPro | 36530 | 78 | — | 0540-pro.js |
| buyPro | 36608 | 4 | — | 0540-pro.js |
| restorePro | 36612 | 5 | — | 0540-pro.js |
| proChanged | 36618 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36634 | 30 | — | 0550-export.js |
| plainNumber | 36669 | 4 | — | 0550-export.js |
| clearHistImport | 36681 | 4 | histImport | 0550-export.js |
| importHistory | 36685 | 6 | histImport | 0550-export.js |
| csvContext | 36706 | 6 | — | 0550-export.js |
| readContext | 36712 | 13 | — | 0550-export.js |
| mapSnapshot | 36725 | 1 | — | 0550-export.js |
| fitFormOk | 36730 | 1 | — | 0550-export.js |
| histArith | 36731 | 1 | — | 0550-export.js |
| histValueOk | 36732 | 1 | — | 0550-export.js |
| saysExact | 36735 | 1 | — | 0550-export.js |
| keptValueOk | 36736 | 1 | — | 0550-export.js |
| histDec | 36744 | 1 | — | 0550-export.js |
| histKindCell | 36752 | 1 | — | 0550-export.js |
| histValueCell | 36760 | 1 | — | 0550-export.js |
| histSolFits | 36763 | 9 | — | 0550-export.js |
| histValueFits | 36775 | 21 | — | 0550-export.js |
| histToolFromFile | 36800 | 15 | — | 0550-export.js |
| exprForm | 36819 | 1 | — | 0550-export.js |
| histKeyExpr | 36820 | 1 | — | 0550-export.js |
| histFromComma | 36822 | 7 | — | 0550-export.js |
| histFromFile | 36833 | 6 | — | 0550-export.js |
| histExprFromFile | 36842 | 4 | — | 0550-export.js |
| histMinute | 36848 | 1 | — | 0550-export.js |
| histFileSame | 36861 | 23 | — | 0550-export.js |
| histAnswerKey | 36887 | 6 | — | 0550-export.js |
| histSameLine | 36896 | 2 | — | 0550-export.js |
| renumberRead | 36902 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36917 | 6 | — | 0550-export.js |
| parseHistoryFile | 36924 | 94 | — | 0550-export.js |
| histCsvKey | 37043 | 1 | — | 0550-export.js |
| readHistoryFile | 37052 | 85 | histPinned | 0550-export.js |
| historyFileText | 37141 | 1 | — | 0550-export.js |
| exportHistory | 37144 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37175 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37180 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37188 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37198 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37204 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37213 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37231 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37261 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37284 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37291 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37328 | 7 | — | 0570-back-pause.js |
| resetKeys | 37339 | 5 | — | 0570-back-pause.js |
| resetSheet | 37344 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37369 | 12 | — | 0570-back-pause.js |
| undoReady | 37383 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37387 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37389 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37392 | 7 | — | 0570-back-pause.js |
| resetAll | 37399 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37429 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37438 | 23 | — | 0570-back-pause.js |
| defsOf | 37461 | 1 | — | 0570-back-pause.js |
| namesGone | 37463 | 10 | — | 0570-back-pause.js |
| putBackLater | 37476 | 7 | — | 0570-back-pause.js |
| lostSheet | 37485 | 10 | — | 0570-back-pause.js |
| resetUndo | 37495 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37556 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37565 | 4 | — | 0570-back-pause.js |
| plainObj | 37569 | 1 | — | 0570-back-pause.js |
| keptInner | 37571 | 1 | — | 0570-back-pause.js |
| nameOk | 37573 | 1 | — | 0570-back-pause.js |
| textOk | 37574 | 1 | — | 0570-back-pause.js |
| defVarOk | 37575 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37576 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37579 | 2 | — | 0570-back-pause.js |
| backupValue | 37582 | 57 | — | 0570-back-pause.js |
| backupCheck | 37642 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37691 | 4 | — | 0570-back-pause.js |
| utf8Size | 37716 | 10 | — | 0570-back-pause.js |
| megabytes | 37726 | 1 | — | 0570-back-pause.js |
| groupedInt | 37727 | 1 | — | 0570-back-pause.js |
| backupOver | 37729 | 35 | — | 0570-back-pause.js |
| backupData | 37765 | 24 | — | 0570-back-pause.js |
| backupExport | 37789 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37826 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37840 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37858 | 13 | — | 0570-back-pause.js |
| backupArrived | 37872 | 7 | — | 0570-back-pause.js |
| backupSheet | 37880 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37910 | 1 | — | 0570-back-pause.js |
| defineEach | 37912 | 13 | — | 0570-back-pause.js |
| backupApply | 37925 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37976 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37977 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38010 | 3 | — | 0580-boot.js |
| activeSkin | 38013 | 1 | — | 0580-boot.js |
| skinFace | 38015 | 6 | — | 0580-boot.js |
| openSettingAt | 38022 | 8 | — | 0580-boot.js |
| openThemes | 38031 | 5 | — | 0580-boot.js |
| closeSkinTip | 38041 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38042 | 21 | skinTip | 0580-boot.js |
| tellBars | 38066 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38076 | 7 | — | 0580-boot.js |
| addKeyHint | 38084 | 4 | — | 0580-boot.js |
| syncKeyHints | 38088 | 6 | — | 0580-boot.js |
| fitKeyHints | 38096 | 13 | — | 0580-boot.js |
| applyTheme | 38110 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38141 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38166 | 19 | — | 0580-boot.js |
| chooseLanguage | 38188 | 5 | — | 0580-boot.js |
| langAutoLabel | 38194 | 5 | — | 0580-boot.js |
| langAutoNote | 38199 | 1 | — | 0580-boot.js |
| setLanguage | 38200 | 25 | — | 0580-boot.js |
| boot | 38249 | 29 | — | 0580-boot.js |
| startupMark | 38283 | 8 | — | 0580-boot.js |
| startEngine | 38291 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
