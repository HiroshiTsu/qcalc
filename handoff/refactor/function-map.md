# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,330、ページの関数の一番上の関数 1,730、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24226 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32243 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31270 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25642 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5499 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23970 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32999 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27084 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29085 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14328 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35769 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17678 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26297 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23055 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9378 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34073 | 189 | tools | 0480-tools-1.js |
| build3d | 20363 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22048 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21133 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17901 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22847 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11796 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30870 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27453 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17157 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33812 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17421 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18465 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4936 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15031 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11965 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29319 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11120 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27634 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8494 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27747 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31143 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13070 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37957 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5428 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5428 | 3 | 2 | commit, commitWork |
| skinTip | 38022 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5428 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12454 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13070 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36660 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28511 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36174 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5428 | 2 | 1 | commitWork |
| flashTimer | 5792 | 2 | 1 | flashRecorded |
| iRad | 15437 | 2 | 1 | computeCurveSolid |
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
| resolveRefs | 7852 | 22 | — | 0120-giac-3.js |
| putAns | 7878 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7889 | 1 | — | 0120-giac-3.js |
| isOwnName | 7900 | 1 | — | 0120-giac-3.js |
| ansApart | 7901 | 1 | — | 0120-giac-3.js |
| ansFixed | 7902 | 12 | — | 0120-giac-3.js |
| ansNot | 7914 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7928 | 1 | — | 0120-giac-3.js |
| hasConstant | 7961 | 4 | — | 0120-giac-3.js |
| rowValue | 7966 | 9 | — | 0120-giac-3.js |
| insertText | 7978 | 1 | — | 0120-giac-3.js |
| wrapValue | 7979 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7982 | 7 | — | 0120-giac-3.js |
| roundHowText | 7990 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7996 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8002 | 1 | — | 0120-giac-3.js |
| sureZeros | 8007 | 5 | — | 0120-giac-3.js |
| farFrom | 8013 | 8 | — | 0120-giac-3.js |
| halfUlp | 8022 | 1 | — | 0120-giac-3.js |
| keptValue | 8030 | 9 | — | 0120-giac-3.js |
| applyUnc | 8041 | 1 | — | 0120-giac-3.js |
| settlePM | 8046 | 1 | — | 0120-giac-3.js |
| settleUnc | 8051 | 23 | — | 0120-giac-3.js |
| pmRight | 8091 | 1 | — | 0120-giac-3.js |
| lossKind | 8092 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8107 | 1 | — | 0120-giac-3.js |
| lossFound | 8111 | 18 | — | 0120-giac-3.js |
| settleLoss | 8131 | 35 | — | 0120-giac-3.js |
| lossPreview | 8168 | 6 | — | 0120-giac-3.js |
| decParts | 8176 | 1 | — | 0120-giac-3.js |
| sigDigits | 8178 | 1 | — | 0120-giac-3.js |
| roundSig | 8180 | 1 | — | 0120-giac-3.js |
| decAgree | 8182 | 1 | — | 0120-giac-3.js |
| curPrecision | 8184 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8188 | 1 | — | 0120-giac-3.js |
| ansBack | 8204 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8222 | 1 | — | 0120-giac-3.js |
| bigGet | 8228 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8231 | 1 | — | 0120-giac-3.js |
| bigTried | 8232 | 1 | — | 0120-giac-3.js |
| hpGet | 8233 | 1 | — | 0120-giac-3.js |
| selUnc | 8237 | 5 | — | 0120-giac-3.js |
| lineUsable | 8243 | 1 | — | 0120-giac-3.js |
| refApprox | 8245 | 7 | — | 0120-giac-3.js |
| refineRefs | 8256 | 36 | — | 0120-giac-3.js |
| askExact | 8298 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8306 | 10 | — | 0120-giac-3.js |
| knowSure | 8318 | 26 | — | 0120-giac-3.js |
| sureRefs | 8345 | 6 | — | 0120-giac-3.js |
| lineAgain | 8356 | 1 | — | 0120-giac-3.js |
| ungrouped | 8357 | 1 | — | 0120-giac-3.js |
| bigExact | 8358 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8399 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8411 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8417 | 4 | — | 0120-giac-3.js |
| insertResult | 8422 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8461 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8470 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8472 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8478 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8479 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8487 | 1 | — | 0120-giac-3.js |
| renderHistory | 8495 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8534 | 4 | — | 0120-giac-3.js |
| drawOlder | 8538 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8553 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8557 | 12 | — | 0120-giac-3.js |
| historyItem | 8570 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8633 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8659 | 16 | — | 0120-giac-3.js |
| oneItems | 8682 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8683 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8684 | 11 | — | 0120-giac-3.js |
| oneLines | 8695 | 14 | — | 0120-giac-3.js |
| edgeFade | 8711 | 6 | — | 0120-giac-3.js |
| fadeSel | 8721 | 1 | — | 0120-giac-3.js |
| fadesIn | 8722 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8735 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8747 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8778 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8830 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8831 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8839 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8874 | 1 | — | 0120-giac-3.js |
| historyMenu | 8875 | 93 | — | 0120-giac-3.js |
| functionOfX | 8971 | 8 | — | 0120-giac-3.js |
| outerParens | 8980 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8999 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9058 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9068 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9078 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9091 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9096 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9108 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9110 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9123 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9126 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9146 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9152 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9153 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9160 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9190 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9191 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9195 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9213 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9331 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9378 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9569 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9631 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9666 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9687 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10801 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10815 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10818 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10824 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10825 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10842 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10846 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10847 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10859 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10869 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10931 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10971 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11104 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11146 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11153 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11154 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11166 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11167 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11168 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11169 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11175 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11201 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11212 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11226 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11294 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11336 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11345 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11354 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11363 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11373 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11389 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11397 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11403 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11419 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11424 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11436 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11437 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11439 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11442 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11448 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11461 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11462 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11464 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11471 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11489 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11500 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11505 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11519 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11535 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11542 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11550 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11551 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11600 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11602 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11646 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11664 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11672 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11693 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11694 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11707 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11723 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11757 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11771 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11778 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11779 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11791 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11796 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11957 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11967 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11985 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11994 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12015 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12021 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12042 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12048 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12058 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12073 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12105 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12110 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12149 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12179 | 4 | — | 0150-a-line-of-the.js |
| layers | 12183 | 17 | — | 0150-a-line-of-the.js |
| panel | 12202 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12247 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12322 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12330 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12347 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12398 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12428 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12455 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12460 | 14 | — | 0160-examples.js |
| runStarter | 12474 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12484 | 1 | — | 0160-examples.js |
| useExample | 12626 | 4 | — | 0160-examples.js |
| openExamples | 12630 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12666 | 8 | — | 0170-catalogs.js |
| readCatalog | 12674 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12712 | 7 | — | 0170-catalogs.js |
| catName | 12756 | 1 | — | 0170-catalogs.js |
| openCatalog | 12909 | 68 | — | 0170-catalogs.js |
| localName | 12982 | 8 | — | 0170-catalogs.js |
| catalogRow | 12990 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13030 | 6 | — | 0170-catalogs.js |
| argSep | 13038 | 1 | — | 0170-catalogs.js |
| syntaxText | 13039 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13050 | 4 | — | 0170-catalogs.js |
| useItem | 13054 | 5 | — | 0170-catalogs.js |
| unitText | 13096 | 5 | — | 0170-catalogs.js |
| loadSugData | 13101 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13108 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13136 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13152 | 15 | — | 0170-catalogs.js |
| unitsIn | 13169 | 14 | — | 0170-catalogs.js |
| unitNote | 13183 | 1 | — | 0170-catalogs.js |
| conversionChips | 13222 | 13 | — | 0170-catalogs.js |
| nameChips | 13237 | 40 | — | 0170-catalogs.js |
| unitCategory | 13278 | 4 | — | 0170-catalogs.js |
| showSuggest | 13282 | 11 | — | 0170-catalogs.js |
| applySuggest | 13294 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13321 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13363 | 62 | — | 0170-catalogs.js |
| argContext | 13431 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13449 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13486 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13518 | 1 | — | 0180-plot.js |
| topParts | 13520 | 12 | — | 0180-plot.js |
| topEquals | 13533 | 9 | — | 0180-plot.js |
| polarText | 13543 | 1 | — | 0180-plot.js |
| lineItems | 13545 | 28 | — | 0180-plot.js |
| equal2dKey | 13577 | 1 | — | 0180-plot.js |
| equal2dFor | 13578 | 9 | — | 0180-plot.js |
| plotItems | 13587 | 7 | — | 0180-plot.js |
| itemDefines | 13597 | 1 | — | 0180-plot.js |
| boxKind | 13612 | 1 | — | 0180-plot.js |
| tRange | 13614 | 1 | — | 0180-plot.js |
| sampleCurve | 13616 | 28 | — | 0180-plot.js |
| marchCells | 13646 | 48 | — | 0180-plot.js |
| gridAxis | 13694 | 1 | — | 0180-plot.js |
| computeImplicit | 13696 | 50 | — | 0180-plot.js |
| implicitWindow | 13747 | 8 | — | 0180-plot.js |
| shownExpr | 13758 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13770 | 1 | — | 0190-sliders.js |
| fkLetters | 13773 | 4 | — | 0190-sliders.js |
| sliderLetters | 13777 | 10 | — | 0190-sliders.js |
| withSliders | 13788 | 4 | — | 0190-sliders.js |
| sliderOf | 13795 | 9 | — | 0190-sliders.js |
| sliderSet | 13804 | 5 | — | 0190-sliders.js |
| sliderValues | 13809 | 5 | — | 0190-sliders.js |
| sliderShown | 13814 | 1 | — | 0190-sliders.js |
| sliderBox | 13817 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13945 | 22 | — | 0190-sliders.js |
| sliderGif | 13969 | 39 | — | 0190-sliders.js |
| frameWithBand | 14009 | 12 | — | 0190-sliders.js |
| closedCurve | 14023 | 6 | — | 0190-sliders.js |
| selfCrossings | 14035 | 35 | — | 0190-sliders.js |
| crossesItself | 14070 | 40 | — | 0190-sliders.js |
| polarCover | 14119 | 42 | — | 0190-sliders.js |
| overlapShare | 14161 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14201 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14232 | 1 | — | 0190-sliders.js |
| curveValue | 14233 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14254 | 23 | — | 0190-sliders.js |
| computeCurves | 14277 | 12 | — | 0190-sliders.js |
| curvesBox | 14290 | 8 | — | 0190-sliders.js |
| drawCurves | 14298 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14318 | 10 | — | 0190-sliders.js |
| openPlot | 14328 | 212 | — | 0190-sliders.js |
| openPlotWith | 14548 | 30 | — | 0190-sliders.js |
| askEngine | 14583 | 4 | — | 0190-sliders.js |
| askNumber | 14592 | 4 | — | 0190-sliders.js |
| askText | 14598 | 1 | — | 0190-sliders.js |
| withoutC | 14602 | 8 | — | 0190-sliders.js |
| applyPending | 14611 | 45 | — | 0190-sliders.js |
| compute | 14656 | 98 | — | 0190-sliders.js |
| autoView | 14754 | 50 | — | 0190-sliders.js |
| ctlRoom | 14805 | 4 | — | 0190-sliders.js |
| withoutRoom | 14810 | 5 | — | 0190-sliders.js |
| gifRoom | 14816 | 5 | — | 0190-sliders.js |
| niceStep | 14821 | 6 | — | 0190-sliders.js |
| fmt | 14828 | 7 | — | 0190-sliders.js |
| gridValues | 14837 | 8 | — | 0190-sliders.js |
| viewOk | 14846 | 4 | — | 0190-sliders.js |
| draw | 14850 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14961 | 27 | — | 0190-sliders.js |
| shortValue | 14990 | 10 | — | 0190-sliders.js |
| zoom | 15000 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15031 | 134 | — | 0190-sliders.js |
| showPoint | 15165 | 22 | — | 0190-sliders.js |
| setItems | 15188 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15220 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15268 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15269 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15274 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15290 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15294 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15295 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15310 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15339 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15349 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15374 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15440 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15447 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15458 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15469 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15479 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15505 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15523 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15547 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15559 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15581 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15601 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15624 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15634 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15648 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15676 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15682 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15707 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15727 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15750 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15756 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15763 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15785 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15816 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15822 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15832 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15864 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15884 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15886 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15896 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15914 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15923 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15939 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15951 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15964 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15966 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15971 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15977 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15978 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15980 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15981 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15988 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 15998 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16006 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16058 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16063 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16071 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16086 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16118 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16186 | 62 | — | 0230-area.js |
| syncAreaBox | 16249 | 8 | — | 0230-area.js |
| setAreaOpen | 16259 | 11 | — | 0230-area.js |
| revToggled | 16272 | 11 | — | 0230-area.js |
| revFailed | 16291 | 6 | — | 0230-area.js |
| revLit | 16297 | 1 | — | 0230-area.js |
| revTo3d | 16298 | 25 | — | 0230-area.js |
| revHint | 16325 | 13 | — | 0230-area.js |
| revReady | 16340 | 7 | — | 0230-area.js |
| buildShapes | 16351 | 27 | — | 0230-area.js |
| buildShapes2d | 16378 | 1 | — | 0230-area.js |
| drawShape2d | 16381 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16393 | 23 | — | 0230-area.js |
| areaG | 16416 | 1 | — | 0230-area.js |
| areaTyped | 16420 | 1 | — | 0230-area.js |
| areaPairChanged | 16421 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16493 | 16 | — | 0230-area.js |
| findCrossings | 16513 | 44 | — | 0230-area.js |
| crossingsOver | 16560 | 12 | — | 0230-area.js |
| niceNumber | 16574 | 14 | — | 0230-area.js |
| short | 16588 | 1 | — | 0230-area.js |
| splitRoots | 16590 | 8 | — | 0230-area.js |
| computeArea | 16601 | 11 | — | 0230-area.js |
| areaNotDrawn | 16613 | 10 | — | 0230-area.js |
| areaKey | 16624 | 4 | — | 0230-area.js |
| showAreaMode | 16628 | 7 | — | 0230-area.js |
| setAreaMode | 16635 | 11 | — | 0230-area.js |
| revealArea | 16647 | 9 | — | 0230-area.js |
| computeAreaOnly | 16657 | 95 | — | 0230-area.js |
| seriesY | 16754 | 11 | — | 0230-area.js |
| drawArea | 16765 | 88 | — | 0230-area.js |
| fmtK | 16854 | 5 | — | 0230-area.js |
| revState | 16860 | 4 | — | 0230-area.js |
| revUndoable | 16864 | 12 | — | 0230-area.js |
| revRestore | 16876 | 7 | — | 0230-area.js |
| revOpen | 16884 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16903 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16904 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16906 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16911 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16923 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16926 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16939 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16954 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17003 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17010 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17017 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17028 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17051 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17072 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17086 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17096 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17100 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17155 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17157 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17303 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17330 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17421 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17567 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17599 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17612 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17628 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17629 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17631 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17643 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17656 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17663 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17667 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17678 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17884 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17901 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18067 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18085 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18088 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18112 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18132 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18139 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18164 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18177 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18243 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18356 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18391 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18404 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18434 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18456 | 1 | — | 0260-volume.js |
| shapeTo3d | 18458 | 7 | — | 0260-volume.js |
| buildVolume3d | 18465 | 143 | — | 0260-volume.js |
| volumeAuto | 18610 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18622 | 6 | — | 0260-volume.js |
| drawSphere | 18630 | 26 | — | 0260-volume.js |
| clearVolume | 18657 | 8 | — | 0260-volume.js |
| setVolumeShade | 18667 | 15 | — | 0260-volume.js |
| solidNow | 18690 | 7 | — | 0260-volume.js |
| showSolidValues | 18697 | 17 | — | 0260-volume.js |
| solidRefresh | 18715 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18720 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18727 | 30 | — | 0260-volume.js |
| volumeSetup | 18758 | 10 | — | 0260-volume.js |
| realRegion | 18778 | 10 | — | 0260-volume.js |
| findRealRegion | 18788 | 58 | — | 0260-volume.js |
| signChanges | 18847 | 9 | — | 0260-volume.js |
| polar | 18856 | 1 | — | 0260-volume.js |
| regionExpr | 18859 | 6 | — | 0260-volume.js |
| regionNumeric | 18867 | 10 | — | 0260-volume.js |
| regionDigits | 18878 | 1 | — | 0260-volume.js |
| regionExact | 18884 | 1 | — | 0260-volume.js |
| regionIntegral | 18887 | 8 | — | 0260-volume.js |
| aboutValue | 18896 | 1 | — | 0260-volume.js |
| computeVolume | 18899 | 32 | — | 0260-volume.js |
| encOffer | 18934 | 9 | — | 0260-volume.js |
| computeSurface | 18945 | 71 | — | 0260-volume.js |
| encD | 19039 | 1 | — | 0260-volume.js |
| encGrid | 19041 | 5 | — | 0260-volume.js |
| encParts | 19047 | 22 | — | 0260-volume.js |
| encEdge | 19071 | 14 | — | 0260-volume.js |
| nearSimples | 19086 | 12 | — | 0260-volume.js |
| nearSimple | 19098 | 1 | — | 0260-volume.js |
| shiftSq | 19100 | 1 | — | 0260-volume.js |
| encValues | 19102 | 1 | — | 0260-volume.js |
| encRound | 19104 | 39 | — | 0260-volume.js |
| encRect | 19145 | 33 | — | 0260-volume.js |
| encSum | 19180 | 28 | — | 0260-volume.js |
| encNumeric | 19210 | 6 | — | 0260-volume.js |
| encText | 19217 | 12 | — | 0260-volume.js |
| encExpr | 19231 | 13 | — | 0260-volume.js |
| encIntegral | 19246 | 20 | — | 0260-volume.js |
| encRegion | 19269 | 34 | — | 0260-volume.js |
| computeEnclosed | 19304 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19394 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19395 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19408 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19420 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19441 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19443 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19543 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19616 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19633 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19633 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19635 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19643 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19658 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19666 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19672 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19707 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19717 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19729 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19813 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19819 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19828 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19907 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19909 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19918 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19943 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19974 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20040 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20060 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20073 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20084 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20085 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20091 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20149 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20151 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20152 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20153 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20154 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20191 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20205 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20206 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20212 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20236 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20245 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20280 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20287 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20290 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20297 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20315 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20322 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20350 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20357 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20362 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20363 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20551 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20564 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20614 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20622 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20638 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20672 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20690 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20691 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20698 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20704 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20716 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20721 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20736 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20755 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20776 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20826 | 10 | — | 0290-3d-plot-1.js |
| labText | 20837 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20840 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20841 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20852 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20867 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20872 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20891 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20906 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20935 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20937 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20939 | 1 | — | 0290-3d-plot-1.js |
| digits | 20941 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20951 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20955 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20962 | 29 | — | 0290-3d-plot-1.js |
| digText | 20992 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21001 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21003 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21005 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21009 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21021 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21101 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21110 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21126 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21133 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21306 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21333 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21362 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21383 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21395 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21408 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21421 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21479 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21482 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21511 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21589 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21620 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21661 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21706 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21713 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21719 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21728 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21733 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21739 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21740 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21741 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21745 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21746 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21747 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21755 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21807 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21831 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21888 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21918 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21951 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21975 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21982 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22041 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22048 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22259 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22278 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22321 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22324 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22325 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22327 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22331 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22337 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22452 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22501 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22521 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22656 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22669 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22726 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22847 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23012 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23055 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23256 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23277 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23279 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23290 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23309 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23340 | 1 | — | 0310-3d-plot-3.js |
| pp | 23342 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23345 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23352 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23362 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23369 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23407 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23447 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23455 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23462 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23492 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23494 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23501 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23518 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23532 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23607 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23722 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23792 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23821 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23874 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23899 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23958 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23970 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24222 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24226 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25013 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25026 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25047 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25078 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25298 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25299 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25301 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25310 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25311 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25313 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25316 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25317 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25323 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25334 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25335 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25348 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25381 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25395 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25415 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25438 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25462 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25482 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25499 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25504 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25510 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25524 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25525 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25542 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25568 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25579 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25603 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25616 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25642 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26182 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26188 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26190 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26209 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26267 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26271 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26277 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26285 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26297 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26499 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26561 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26564 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26567 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26568 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26569 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26595 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26602 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26614 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26623 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26643 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26666 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26672 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26676 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26695 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26733 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26777 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26811 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26813 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26814 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26820 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26822 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26834 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26847 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26859 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26870 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26889 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26902 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26924 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26931 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26943 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26948 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26993 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27021 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27036 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27084 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27304 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27329 | 14 | — | 0380-user-definitions.js |
| noteNames | 27344 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27363 | 8 | — | 0380-user-definitions.js |
| noArgument | 27372 | 1 | — | 0380-user-definitions.js |
| savedForm | 27374 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27379 | 30 | — | 0380-user-definitions.js |
| renameDef | 27413 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27424 | 5 | — | 0380-user-definitions.js |
| defsNow | 27430 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27436 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27452 | 1 | — | 0380-user-definitions.js |
| openDefs | 27453 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27608 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27616 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27635 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27663 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27673 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27674 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27683 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27694 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27704 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27748 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27769 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27781 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27794 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27807 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27808 | 28 | — | 0400-history-search-selection.js |
| selKey | 27841 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27842 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27866 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27891 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27899 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27928 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27936 | 12 | — | 0400-history-search-selection.js |
| selMore | 27948 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28021 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28026 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28038 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28039 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28055 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28064 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28094 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28108 | 7 | — | 0410-memory-keys.js |
| showMemory | 28115 | 10 | — | 0410-memory-keys.js |
| memOp | 28131 | 18 | memory | 0410-memory-keys.js |
| memRecall | 28149 | 3 | — | 0410-memory-keys.js |
| memAdd | 28154 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28223 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28240 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28245 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28262 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28272 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28278 | 5 | — | 0420-what-is-new.js |
| closeNews | 28285 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28286 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28342 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28365 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28366 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28369 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28380 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28382 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28411 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28421 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28426 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28435 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28485 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28487 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28503 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28512 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28521 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28539 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28561 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28579 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28588 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28605 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28608 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28614 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28623 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28633 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28644 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28669 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28673 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28680 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28701 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28702 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28716 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28722 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28728 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28743 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28847 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28854 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28882 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28888 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28897 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28904 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28911 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28913 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28919 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28924 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28929 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28930 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28931 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28940 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28945 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28956 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28963 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28987 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28990 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29007 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29038 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29045 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29048 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29051 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29055 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29066 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29085 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29304 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29322 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29324 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29332 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29335 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29344 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29351 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29358 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29386 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29387 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29391 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29403 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29417 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29479 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29512 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29600 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29613 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29650 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29652 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29654 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29657 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29664 | 1 | — | 0440-everyday-calculations.js |
| grown | 29667 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29669 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29748 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29750 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29789 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29796 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29798 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29799 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29801 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29801 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29803 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29805 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29808 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29812 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29812 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29814 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29815 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29816 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29818 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29820 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29833 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29837 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29838 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29842 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29901 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29911 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29921 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30019 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30093 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30142 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30219 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30259 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30265 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30323 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30330 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30332 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30352 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30353 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30354 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30356 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30359 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30360 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30406 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30421 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30425 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30431 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30437 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30486 | 4 | — | 0450-conversion.js |
| fuelTo | 30490 | 1 | — | 0450-conversion.js |
| fuelFrom | 30491 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30494 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30513 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30515 | 5 | — | 0460-statistics-1.js |
| statNum | 30521 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30536 | 5 | — | 0460-statistics-1.js |
| statVal | 30545 | 4 | — | 0460-statistics-1.js |
| statPlain | 30557 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30568 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30580 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30592 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30605 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30612 | 4 | — | 0460-statistics-1.js |
| statMedian | 30622 | 1 | — | 0460-statistics-1.js |
| statSum | 30626 | 5 | — | 0460-statistics-1.js |
| statOne | 30632 | 17 | — | 0460-statistics-1.js |
| allSame | 30652 | 1 | — | 0460-statistics-1.js |
| statLine | 30655 | 17 | — | 0460-statistics-1.js |
| statR2 | 30674 | 10 | — | 0460-statistics-1.js |
| statModels | 30685 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30802 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30816 | 1 | — | 0460-statistics-1.js |
| notePut | 30817 | 1 | — | 0460-statistics-1.js |
| noteSum | 30818 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30819 | 21 | — | 0460-statistics-1.js |
| slipKey | 30868 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30870 | 155 | — | 0460-statistics-1.js |
| importDecode | 31040 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31057 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31078 | 7 | — | 0460-statistics-1.js |
| importParse | 31086 | 33 | — | 0460-statistics-1.js |
| importFailText | 31119 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31130 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31145 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31220 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31244 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31250 | 2 | — | 0460-statistics-1.js |
| noteWord | 31254 | 1 | — | 0460-statistics-1.js |
| noteUses | 31256 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31270 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31948 | 9 | — | 0460-statistics-1.js |
| DISTS | 31958 | 7 | — | 0460-statistics-1.js |
| distCheck | 31967 | 7 | — | 0460-statistics-1.js |
| distPdf | 31975 | 14 | — | 0460-statistics-1.js |
| distMoments | 32010 | 7 | — | 0470-statistics-2.js |
| distRange | 32017 | 8 | — | 0470-statistics-2.js |
| distExpr | 32031 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32048 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32091 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32119 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32135 | 8 | — | 0470-statistics-2.js |
| tickNum | 32143 | 1 | — | 0470-statistics-2.js |
| binStep | 32147 | 10 | — | 0470-statistics-2.js |
| statPoly | 32158 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32179 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32181 | 1 | — | 0470-statistics-2.js |
| statsNow | 32187 | 1 | — | 0470-statistics-2.js |
| statsWith | 32194 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32206 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32229 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32243 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32985 | 5 | — | 0470-statistics-2.js |
| convertPane | 32992 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32999 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33435 | 1 | — | 0480-tools-1.js |
| toolMatches | 33436 | 6 | — | 0480-tools-1.js |
| toolTexts | 33447 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33460 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33469 | 4 | — | 0480-tools-1.js |
| toolMoment | 33478 | 1 | — | 0480-tools-1.js |
| toolCopy | 33479 | 1 | — | 0480-tools-1.js |
| toolKeep | 33480 | 1 | — | 0480-tools-1.js |
| toolMemo | 33482 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33483 | 1 | — | 0480-tools-1.js |
| itApi | 33484 | 8 | — | 0480-tools-1.js |
| loadCAD | 33493 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33499 | 4 | — | 0480-tools-1.js |
| cadApi | 33503 | 12 | — | 0480-tools-1.js |
| openCAD | 33515 | 4 | — | 0480-tools-1.js |
| pickCad | 33521 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33546 | 8 | — | 0480-tools-1.js |
| cadArrived | 33554 | 26 | — | 0480-tools-1.js |
| loadAR | 33581 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33584 | 4 | — | 0480-tools-1.js |
| arApi | 33590 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33597 | 3 | — | 0480-tools-1.js |
| loadTech | 33603 | 4 | — | 0480-tools-1.js |
| jsonOf | 33607 | 1 | — | 0480-tools-1.js |
| techApi | 33608 | 23 | — | 0480-tools-1.js |
| openTech | 33631 | 3 | — | 0480-tools-1.js |
| openToolLine | 33635 | 1 | — | 0480-tools-1.js |
| itKindOf | 33640 | 15 | — | 0480-tools-1.js |
| itWork | 33655 | 4 | — | 0480-tools-1.js |
| itPreview | 33660 | 8 | — | 0480-tools-1.js |
| itCommit | 33669 | 11 | — | 0480-tools-1.js |
| updateItBand | 33683 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33699 | 3 | — | 0480-tools-1.js |
| useTool | 33702 | 11 | — | 0480-tools-1.js |
| toolRow | 33713 | 5 | — | 0480-tools-1.js |
| openTools | 33718 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33784 | 2 | — | 0480-tools-1.js |
| PV | 33787 | 23 | — | 0480-tools-1.js |
| PHYS | 33812 | 144 | — | 0480-tools-1.js |
| sigDigits | 33957 | 8 | — | 0480-tools-1.js |
| sigRound | 33967 | 13 | — | 0480-tools-1.js |
| unitShow | 33981 | 1 | — | 0480-tools-1.js |
| supNum | 33982 | 1 | — | 0480-tools-1.js |
| unitDim | 33985 | 8 | — | 0480-tools-1.js |
| closedExpr | 33996 | 1 | — | 0480-tools-1.js |
| physValue | 33997 | 16 | — | 0480-tools-1.js |
| physParse | 34014 | 6 | — | 0480-tools-1.js |
| physSolve | 34026 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34073 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34270 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34271 | 1 | — | 0480-tools-1.js |
| prRng | 34274 | 5 | — | 0480-tools-1.js |
| prGcd | 34279 | 1 | — | 0480-tools-1.js |
| prQ | 34280 | 1 | — | 0480-tools-1.js |
| prQtext | 34281 | 1 | — | 0480-tools-1.js |
| prPoly | 34284 | 9 | — | 0480-tools-1.js |
| prMake | 34294 | 75 | — | 0480-tools-1.js |
| prSteps | 34370 | 1 | — | 0480-tools-1.js |
| prAsk | 34371 | 6 | — | 0480-tools-1.js |
| prAnswer | 34378 | 8 | — | 0480-tools-1.js |
| prParts | 34387 | 7 | — | 0480-tools-1.js |
| prJudge | 34395 | 23 | — | 0480-tools-1.js |
| prHint | 34419 | 11 | — | 0480-tools-1.js |
| prRedo | 34430 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34431 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34432 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34436 | 2 | — | 0480-tools-1.js |
| prIsIT | 34438 | 1 | — | 0480-tools-1.js |
| prSub | 34439 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34440 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34441 | 76 | — | 0480-tools-1.js |
| prAskIT | 34517 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34543 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34555 | 18 | — | 0480-tools-1.js |
| prHintIT | 34574 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34602 | 32 | — | 0480-tools-1.js |
| itGoName | 34750 | 6 | — | 0490-tools-2.js |
| itGo | 34756 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34761 | 23 | — | 0490-tools-2.js |
| openITIndex | 34784 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34798 | 13 | — | 0490-tools-2.js |
| prPrint | 34811 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34821 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34931 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35015 | 1 | — | 0490-tools-2.js |
| cardOf | 35024 | 1 | — | 0490-tools-2.js |
| levelName | 35025 | 1 | — | 0490-tools-2.js |
| openLearn | 35026 | 30 | — | 0490-tools-2.js |
| cardGraph | 35057 | 37 | — | 0490-tools-2.js |
| cardExample | 35098 | 18 | — | 0490-tools-2.js |
| cardSection | 35116 | 1 | — | 0490-tools-2.js |
| symLearned | 35133 | 1 | — | 0490-tools-2.js |
| symDictInto | 35134 | 25 | — | 0490-tools-2.js |
| symExample | 35163 | 7 | — | 0490-tools-2.js |
| symSlider | 35171 | 28 | — | 0490-tools-2.js |
| openSymCard | 35200 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35227 | 33 | — | 0490-tools-2.js |
| openCard | 35261 | 34 | — | 0490-tools-2.js |
| autoArgs | 35296 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35297 | 27 | — | 0490-tools-2.js |
| keyWhere | 35328 | 8 | — | 0490-tools-2.js |
| howShown | 35336 | 1 | — | 0490-tools-2.js |
| howGo | 35337 | 1 | — | 0490-tools-2.js |
| howRow | 35338 | 9 | — | 0490-tools-2.js |
| cardForLine | 35348 | 24 | — | 0490-tools-2.js |
| cardKeys | 35373 | 1 | — | 0490-tools-2.js |
| cardHow | 35378 | 7 | — | 0490-tools-2.js |
| lsE | 35386 | 1 | — | 0490-tools-2.js |
| lsS | 35387 | 1 | — | 0490-tools-2.js |
| ownText | 35389 | 1 | — | 0490-tools-2.js |
| lessonFill | 35400 | 10 | — | 0490-tools-2.js |
| prHow | 35412 | 1 | — | 0490-tools-2.js |
| unitSheet | 35415 | 10 | — | 0490-tools-2.js |
| newestLine | 35428 | 1 | — | 0490-tools-2.js |
| openToolId | 35429 | 1 | — | 0490-tools-2.js |
| open3dTry | 35430 | 7 | — | 0490-tools-2.js |
| needLine | 35437 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35438 | 36 | — | 0490-tools-2.js |
| openAppCard | 35474 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35493 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35498 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35506 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35518 | 8 | — | 0500-lists.js |
| openLists | 35526 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35550 | 2 | — | 0510-result-actions.js |
| copyActs | 35552 | 1 | — | 0510-result-actions.js |
| valueSheet | 35553 | 6 | — | 0510-result-actions.js |
| resultSheet | 35567 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35580 | 7 | — | 0510-result-actions.js |
| keepResult | 35594 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35769 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35977 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36019 | 1 | — | 0520-settings.js |
| updateChips | 36020 | 12 | — | 0520-settings.js |
| fitBar | 36040 | 6 | — | 0520-settings.js |
| fitEntry | 36065 | 27 | — | 0520-settings.js |
| fieldInSight | 36094 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36104 | 10 | — | 0520-settings.js |
| precisionOther | 36115 | 6 | — | 0520-settings.js |
| cycle | 36121 | 7 | — | 0520-settings.js |
| quickNow | 36132 | 1 | — | 0520-settings.js |
| quickSheet | 36133 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36155 | 6 | — | 0520-settings.js |
| saveSettings | 36166 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36184 | 5 | — | 0530-about.js |
| shareApp | 36190 | 6 | — | 0530-about.js |
| sendFeedback | 36198 | 9 | — | 0530-about.js |
| openAbout | 36207 | 51 | — | 0530-about.js |
| loadLicenses | 36259 | 10 | — | 0530-about.js |
| openLicenses | 36269 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36298 | 1 | — | 0540-pro.js |
| proPrompt | 36304 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36341 | 5 | — | 0540-pro.js |
| openTerms | 36349 | 1 | — | 0540-pro.js |
| cautionLine | 36355 | 4 | — | 0540-pro.js |
| joinSentences | 36360 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36365 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36377 | 1 | — | 0540-pro.js |
| PRO_LINE | 36379 | 24 | — | 0540-pro.js |
| PRO_INFO | 36404 | 32 | — | 0540-pro.js |
| proFeatures | 36440 | 7 | — | 0540-pro.js |
| proIco | 36470 | 6 | — | 0540-pro.js |
| freeFeatures | 36477 | 6 | — | 0540-pro.js |
| openPro | 36483 | 7 | — | 0540-pro.js |
| proStrip | 36494 | 18 | — | 0540-pro.js |
| fillPro | 36512 | 78 | — | 0540-pro.js |
| buyPro | 36590 | 4 | — | 0540-pro.js |
| restorePro | 36594 | 5 | — | 0540-pro.js |
| proChanged | 36600 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36616 | 30 | — | 0550-export.js |
| plainNumber | 36651 | 4 | — | 0550-export.js |
| clearHistImport | 36663 | 4 | histImport | 0550-export.js |
| importHistory | 36667 | 6 | histImport | 0550-export.js |
| csvContext | 36688 | 6 | — | 0550-export.js |
| readContext | 36694 | 13 | — | 0550-export.js |
| mapSnapshot | 36707 | 1 | — | 0550-export.js |
| fitFormOk | 36712 | 1 | — | 0550-export.js |
| histArith | 36713 | 1 | — | 0550-export.js |
| histValueOk | 36714 | 1 | — | 0550-export.js |
| saysExact | 36717 | 1 | — | 0550-export.js |
| keptValueOk | 36718 | 1 | — | 0550-export.js |
| histDec | 36726 | 1 | — | 0550-export.js |
| histKindCell | 36734 | 1 | — | 0550-export.js |
| histValueCell | 36742 | 1 | — | 0550-export.js |
| histSolFits | 36745 | 9 | — | 0550-export.js |
| histValueFits | 36757 | 21 | — | 0550-export.js |
| histToolFromFile | 36782 | 15 | — | 0550-export.js |
| exprForm | 36801 | 1 | — | 0550-export.js |
| histKeyExpr | 36802 | 1 | — | 0550-export.js |
| histFromComma | 36804 | 7 | — | 0550-export.js |
| histFromFile | 36815 | 6 | — | 0550-export.js |
| histExprFromFile | 36824 | 4 | — | 0550-export.js |
| histMinute | 36830 | 1 | — | 0550-export.js |
| histFileSame | 36843 | 23 | — | 0550-export.js |
| histAnswerKey | 36869 | 6 | — | 0550-export.js |
| histSameLine | 36878 | 2 | — | 0550-export.js |
| renumberRead | 36884 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36899 | 6 | — | 0550-export.js |
| parseHistoryFile | 36906 | 94 | — | 0550-export.js |
| histCsvKey | 37025 | 1 | — | 0550-export.js |
| readHistoryFile | 37034 | 85 | histPinned | 0550-export.js |
| historyFileText | 37123 | 1 | — | 0550-export.js |
| exportHistory | 37126 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37157 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37162 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37170 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37180 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37186 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37195 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37213 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37243 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37266 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37273 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37310 | 7 | — | 0570-back-pause.js |
| resetKeys | 37321 | 5 | — | 0570-back-pause.js |
| resetSheet | 37326 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37351 | 12 | — | 0570-back-pause.js |
| undoReady | 37365 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37369 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37371 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37374 | 7 | — | 0570-back-pause.js |
| resetAll | 37381 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37411 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37420 | 23 | — | 0570-back-pause.js |
| defsOf | 37443 | 1 | — | 0570-back-pause.js |
| namesGone | 37445 | 10 | — | 0570-back-pause.js |
| putBackLater | 37458 | 7 | — | 0570-back-pause.js |
| lostSheet | 37467 | 10 | — | 0570-back-pause.js |
| resetUndo | 37477 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37538 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37547 | 4 | — | 0570-back-pause.js |
| plainObj | 37551 | 1 | — | 0570-back-pause.js |
| keptInner | 37553 | 1 | — | 0570-back-pause.js |
| nameOk | 37555 | 1 | — | 0570-back-pause.js |
| textOk | 37556 | 1 | — | 0570-back-pause.js |
| defVarOk | 37557 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37558 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37561 | 2 | — | 0570-back-pause.js |
| backupValue | 37564 | 57 | — | 0570-back-pause.js |
| backupCheck | 37624 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37673 | 4 | — | 0570-back-pause.js |
| utf8Size | 37698 | 10 | — | 0570-back-pause.js |
| megabytes | 37708 | 1 | — | 0570-back-pause.js |
| groupedInt | 37709 | 1 | — | 0570-back-pause.js |
| backupOver | 37711 | 35 | — | 0570-back-pause.js |
| backupData | 37747 | 24 | — | 0570-back-pause.js |
| backupExport | 37771 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37808 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37822 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37840 | 13 | — | 0570-back-pause.js |
| backupArrived | 37854 | 7 | — | 0570-back-pause.js |
| backupSheet | 37862 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37892 | 1 | — | 0570-back-pause.js |
| defineEach | 37894 | 13 | — | 0570-back-pause.js |
| backupApply | 37907 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37958 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37959 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37992 | 3 | — | 0580-boot.js |
| activeSkin | 37995 | 1 | — | 0580-boot.js |
| skinFace | 37997 | 6 | — | 0580-boot.js |
| openSettingAt | 38004 | 8 | — | 0580-boot.js |
| openThemes | 38013 | 5 | — | 0580-boot.js |
| closeSkinTip | 38023 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38024 | 21 | skinTip | 0580-boot.js |
| tellBars | 38048 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38058 | 7 | — | 0580-boot.js |
| addKeyHint | 38066 | 4 | — | 0580-boot.js |
| syncKeyHints | 38070 | 6 | — | 0580-boot.js |
| fitKeyHints | 38078 | 13 | — | 0580-boot.js |
| applyTheme | 38092 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38123 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38148 | 19 | — | 0580-boot.js |
| chooseLanguage | 38170 | 5 | — | 0580-boot.js |
| langAutoLabel | 38176 | 5 | — | 0580-boot.js |
| langAutoNote | 38181 | 1 | — | 0580-boot.js |
| setLanguage | 38182 | 25 | — | 0580-boot.js |
| boot | 38231 | 29 | — | 0580-boot.js |
| startupMark | 38265 | 8 | — | 0580-boot.js |
| startEngine | 38273 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
