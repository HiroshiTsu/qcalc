# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,521、ページの関数の一番上の関数 1,749、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24278 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32421 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31448 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25694 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5499 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24022 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33177 | 242 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29147 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27136 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14380 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35959 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17730 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26349 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23107 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9383 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34263 | 189 | tools | 0480-tools-1.js |
| build3d | 20415 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22100 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21185 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17953 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22899 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11804 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31048 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27505 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17209 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34002 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17473 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18517 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4936 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15083 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11973 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29384 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11125 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27686 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8499 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27799 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31321 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13121 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 38148 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5428 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5428 | 3 | 2 | commit, commitWork |
| skinTip | 38213 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5428 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12462 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13121 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36851 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28573 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36365 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3518 | 2 | 1 | exprChanged |
| busyTimer | 5428 | 2 | 1 | commitWork |
| flashTimer | 5792 | 2 | 1 | flashRecorded |
| iRad | 15489 | 2 | 1 | computeCurveSolid |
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
| addPrefixed | 12742 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12750 | 7 | — | 0170-catalogs.js |
| catName | 12798 | 1 | — | 0170-catalogs.js |
| openCatalog | 12960 | 68 | — | 0170-catalogs.js |
| localName | 13033 | 8 | — | 0170-catalogs.js |
| catalogRow | 13041 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13081 | 6 | — | 0170-catalogs.js |
| argSep | 13089 | 1 | — | 0170-catalogs.js |
| syntaxText | 13090 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13101 | 4 | — | 0170-catalogs.js |
| useItem | 13105 | 5 | — | 0170-catalogs.js |
| unitText | 13148 | 5 | — | 0170-catalogs.js |
| loadSugData | 13153 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13160 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13188 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13204 | 15 | — | 0170-catalogs.js |
| unitsIn | 13221 | 14 | — | 0170-catalogs.js |
| unitNote | 13235 | 1 | — | 0170-catalogs.js |
| conversionChips | 13274 | 13 | — | 0170-catalogs.js |
| nameChips | 13289 | 40 | — | 0170-catalogs.js |
| unitCategory | 13330 | 4 | — | 0170-catalogs.js |
| showSuggest | 13334 | 11 | — | 0170-catalogs.js |
| applySuggest | 13346 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13373 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13415 | 62 | — | 0170-catalogs.js |
| argContext | 13483 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13501 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13538 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13570 | 1 | — | 0180-plot.js |
| topParts | 13572 | 12 | — | 0180-plot.js |
| topEquals | 13585 | 9 | — | 0180-plot.js |
| polarText | 13595 | 1 | — | 0180-plot.js |
| lineItems | 13597 | 28 | — | 0180-plot.js |
| equal2dKey | 13629 | 1 | — | 0180-plot.js |
| equal2dFor | 13630 | 9 | — | 0180-plot.js |
| plotItems | 13639 | 7 | — | 0180-plot.js |
| itemDefines | 13649 | 1 | — | 0180-plot.js |
| boxKind | 13664 | 1 | — | 0180-plot.js |
| tRange | 13666 | 1 | — | 0180-plot.js |
| sampleCurve | 13668 | 28 | — | 0180-plot.js |
| marchCells | 13698 | 48 | — | 0180-plot.js |
| gridAxis | 13746 | 1 | — | 0180-plot.js |
| computeImplicit | 13748 | 50 | — | 0180-plot.js |
| implicitWindow | 13799 | 8 | — | 0180-plot.js |
| shownExpr | 13810 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13822 | 1 | — | 0190-sliders.js |
| fkLetters | 13825 | 4 | — | 0190-sliders.js |
| sliderLetters | 13829 | 10 | — | 0190-sliders.js |
| withSliders | 13840 | 4 | — | 0190-sliders.js |
| sliderOf | 13847 | 9 | — | 0190-sliders.js |
| sliderSet | 13856 | 5 | — | 0190-sliders.js |
| sliderValues | 13861 | 5 | — | 0190-sliders.js |
| sliderShown | 13866 | 1 | — | 0190-sliders.js |
| sliderBox | 13869 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13997 | 22 | — | 0190-sliders.js |
| sliderGif | 14021 | 39 | — | 0190-sliders.js |
| frameWithBand | 14061 | 12 | — | 0190-sliders.js |
| closedCurve | 14075 | 6 | — | 0190-sliders.js |
| selfCrossings | 14087 | 35 | — | 0190-sliders.js |
| crossesItself | 14122 | 40 | — | 0190-sliders.js |
| polarCover | 14171 | 42 | — | 0190-sliders.js |
| overlapShare | 14213 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14253 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14284 | 1 | — | 0190-sliders.js |
| curveValue | 14285 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14306 | 23 | — | 0190-sliders.js |
| computeCurves | 14329 | 12 | — | 0190-sliders.js |
| curvesBox | 14342 | 8 | — | 0190-sliders.js |
| drawCurves | 14350 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14370 | 10 | — | 0190-sliders.js |
| openPlot | 14380 | 212 | — | 0190-sliders.js |
| openPlotWith | 14600 | 30 | — | 0190-sliders.js |
| askEngine | 14635 | 4 | — | 0190-sliders.js |
| askNumber | 14644 | 4 | — | 0190-sliders.js |
| askText | 14650 | 1 | — | 0190-sliders.js |
| withoutC | 14654 | 8 | — | 0190-sliders.js |
| applyPending | 14663 | 45 | — | 0190-sliders.js |
| compute | 14708 | 98 | — | 0190-sliders.js |
| autoView | 14806 | 50 | — | 0190-sliders.js |
| ctlRoom | 14857 | 4 | — | 0190-sliders.js |
| withoutRoom | 14862 | 5 | — | 0190-sliders.js |
| gifRoom | 14868 | 5 | — | 0190-sliders.js |
| niceStep | 14873 | 6 | — | 0190-sliders.js |
| fmt | 14880 | 7 | — | 0190-sliders.js |
| gridValues | 14889 | 8 | — | 0190-sliders.js |
| viewOk | 14898 | 4 | — | 0190-sliders.js |
| draw | 14902 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15013 | 27 | — | 0190-sliders.js |
| shortValue | 15042 | 10 | — | 0190-sliders.js |
| zoom | 15052 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15083 | 134 | — | 0190-sliders.js |
| showPoint | 15217 | 22 | — | 0190-sliders.js |
| setItems | 15240 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15272 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15320 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15321 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15326 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15342 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15346 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15347 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15362 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15391 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15401 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15426 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15499 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15510 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15521 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15531 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15557 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15575 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15599 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15611 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15633 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15653 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15676 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15686 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15700 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15728 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15734 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15759 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15779 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15802 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15808 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15815 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15837 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15868 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15874 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15884 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15916 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15936 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15938 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15948 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15966 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15975 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15991 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16003 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16016 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16018 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16023 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16029 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16030 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16032 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16033 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16040 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16050 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16058 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16110 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16115 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16123 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16138 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16170 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16238 | 62 | — | 0230-area.js |
| syncAreaBox | 16301 | 8 | — | 0230-area.js |
| setAreaOpen | 16311 | 11 | — | 0230-area.js |
| revToggled | 16324 | 11 | — | 0230-area.js |
| revFailed | 16343 | 6 | — | 0230-area.js |
| revLit | 16349 | 1 | — | 0230-area.js |
| revTo3d | 16350 | 25 | — | 0230-area.js |
| revHint | 16377 | 13 | — | 0230-area.js |
| revReady | 16392 | 7 | — | 0230-area.js |
| buildShapes | 16403 | 27 | — | 0230-area.js |
| buildShapes2d | 16430 | 1 | — | 0230-area.js |
| drawShape2d | 16433 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16445 | 23 | — | 0230-area.js |
| areaG | 16468 | 1 | — | 0230-area.js |
| areaTyped | 16472 | 1 | — | 0230-area.js |
| areaPairChanged | 16473 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16545 | 16 | — | 0230-area.js |
| findCrossings | 16565 | 44 | — | 0230-area.js |
| crossingsOver | 16612 | 12 | — | 0230-area.js |
| niceNumber | 16626 | 14 | — | 0230-area.js |
| short | 16640 | 1 | — | 0230-area.js |
| splitRoots | 16642 | 8 | — | 0230-area.js |
| computeArea | 16653 | 11 | — | 0230-area.js |
| areaNotDrawn | 16665 | 10 | — | 0230-area.js |
| areaKey | 16676 | 4 | — | 0230-area.js |
| showAreaMode | 16680 | 7 | — | 0230-area.js |
| setAreaMode | 16687 | 11 | — | 0230-area.js |
| revealArea | 16699 | 9 | — | 0230-area.js |
| computeAreaOnly | 16709 | 95 | — | 0230-area.js |
| seriesY | 16806 | 11 | — | 0230-area.js |
| drawArea | 16817 | 88 | — | 0230-area.js |
| fmtK | 16906 | 5 | — | 0230-area.js |
| revState | 16912 | 4 | — | 0230-area.js |
| revUndoable | 16916 | 12 | — | 0230-area.js |
| revRestore | 16928 | 7 | — | 0230-area.js |
| revOpen | 16936 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16955 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16956 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16958 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16963 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16975 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16978 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16991 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17006 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17055 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17062 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17069 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17080 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17103 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17124 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17138 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17148 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17152 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17207 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17209 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17355 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17382 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17473 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17619 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17651 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17664 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17680 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17681 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17683 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17695 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17708 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17715 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17719 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17730 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17936 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17953 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18119 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18137 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18140 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18164 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18184 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18191 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18216 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18229 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18295 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18408 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18443 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18456 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18486 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18508 | 1 | — | 0260-volume.js |
| shapeTo3d | 18510 | 7 | — | 0260-volume.js |
| buildVolume3d | 18517 | 143 | — | 0260-volume.js |
| volumeAuto | 18662 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18674 | 6 | — | 0260-volume.js |
| drawSphere | 18682 | 26 | — | 0260-volume.js |
| clearVolume | 18709 | 8 | — | 0260-volume.js |
| setVolumeShade | 18719 | 15 | — | 0260-volume.js |
| solidNow | 18742 | 7 | — | 0260-volume.js |
| showSolidValues | 18749 | 17 | — | 0260-volume.js |
| solidRefresh | 18767 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18772 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18779 | 30 | — | 0260-volume.js |
| volumeSetup | 18810 | 10 | — | 0260-volume.js |
| realRegion | 18830 | 10 | — | 0260-volume.js |
| findRealRegion | 18840 | 58 | — | 0260-volume.js |
| signChanges | 18899 | 9 | — | 0260-volume.js |
| polar | 18908 | 1 | — | 0260-volume.js |
| regionExpr | 18911 | 6 | — | 0260-volume.js |
| regionNumeric | 18919 | 10 | — | 0260-volume.js |
| regionDigits | 18930 | 1 | — | 0260-volume.js |
| regionExact | 18936 | 1 | — | 0260-volume.js |
| regionIntegral | 18939 | 8 | — | 0260-volume.js |
| aboutValue | 18948 | 1 | — | 0260-volume.js |
| computeVolume | 18951 | 32 | — | 0260-volume.js |
| encOffer | 18986 | 9 | — | 0260-volume.js |
| computeSurface | 18997 | 71 | — | 0260-volume.js |
| encD | 19091 | 1 | — | 0260-volume.js |
| encGrid | 19093 | 5 | — | 0260-volume.js |
| encParts | 19099 | 22 | — | 0260-volume.js |
| encEdge | 19123 | 14 | — | 0260-volume.js |
| nearSimples | 19138 | 12 | — | 0260-volume.js |
| nearSimple | 19150 | 1 | — | 0260-volume.js |
| shiftSq | 19152 | 1 | — | 0260-volume.js |
| encValues | 19154 | 1 | — | 0260-volume.js |
| encRound | 19156 | 39 | — | 0260-volume.js |
| encRect | 19197 | 33 | — | 0260-volume.js |
| encSum | 19232 | 28 | — | 0260-volume.js |
| encNumeric | 19262 | 6 | — | 0260-volume.js |
| encText | 19269 | 12 | — | 0260-volume.js |
| encExpr | 19283 | 13 | — | 0260-volume.js |
| encIntegral | 19298 | 20 | — | 0260-volume.js |
| encRegion | 19321 | 34 | — | 0260-volume.js |
| computeEnclosed | 19356 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19446 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19447 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19460 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19472 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19493 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19495 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19595 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19668 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19685 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19685 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19687 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19695 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19710 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19718 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19724 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19759 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19769 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19781 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19865 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19871 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19880 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19959 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19961 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19970 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19995 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20026 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20092 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20112 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20125 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20136 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20137 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20143 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20201 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20202 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20202 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20203 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20204 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20205 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20206 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20243 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20257 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20258 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20264 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20288 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20297 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20332 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20339 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20342 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20349 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20367 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20374 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20402 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20409 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20414 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20415 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20603 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20616 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20666 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20674 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20690 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20724 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20742 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20743 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20750 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20756 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20768 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20773 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20788 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20807 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20828 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20878 | 10 | — | 0290-3d-plot-1.js |
| labText | 20889 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20892 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20893 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20904 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20919 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20924 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20943 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20958 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20987 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20989 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20991 | 1 | — | 0290-3d-plot-1.js |
| digits | 20993 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21003 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21007 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21014 | 29 | — | 0290-3d-plot-1.js |
| digText | 21044 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21053 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21055 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21057 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21061 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21073 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21153 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21162 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21178 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21185 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21358 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21385 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21414 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21435 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21447 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21460 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21473 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21531 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21534 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21563 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21641 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21672 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21713 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21758 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21765 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21771 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21780 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21785 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21791 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21792 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21793 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21797 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21798 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21799 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21807 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21859 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21883 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21940 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21970 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22003 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22027 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22034 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22093 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22100 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22311 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22330 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22373 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22376 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22377 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22379 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22383 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22389 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22504 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22553 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22573 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22708 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22721 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22778 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22899 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23064 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23107 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23308 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23329 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23331 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23342 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23361 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23392 | 1 | — | 0310-3d-plot-3.js |
| pp | 23394 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23397 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23404 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23414 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23421 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23459 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23499 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23507 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23514 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23544 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23546 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23553 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23570 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23584 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23659 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23774 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23844 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23873 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23926 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23951 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24010 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24022 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24274 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24278 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25065 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25078 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25099 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25130 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25350 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25351 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25353 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25362 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25363 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25365 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25368 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25369 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25375 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25386 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25387 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25400 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25433 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25447 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25467 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25490 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25514 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25534 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25551 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25556 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25562 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25576 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25577 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25594 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25620 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25631 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25655 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25668 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25694 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26234 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26240 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26242 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26261 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26319 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26323 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26329 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26337 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26349 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26551 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26613 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26616 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26619 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26620 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26621 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26647 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26654 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26666 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26675 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26695 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26718 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26724 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26728 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26747 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26785 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26829 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26863 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26865 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26866 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26872 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26874 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26886 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26899 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26911 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26922 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26941 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26954 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26976 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26983 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26995 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27000 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27045 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27073 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27088 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27136 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27356 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27381 | 14 | — | 0380-user-definitions.js |
| noteNames | 27396 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27415 | 8 | — | 0380-user-definitions.js |
| noArgument | 27424 | 1 | — | 0380-user-definitions.js |
| savedForm | 27426 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27431 | 30 | — | 0380-user-definitions.js |
| renameDef | 27465 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27476 | 5 | — | 0380-user-definitions.js |
| defsNow | 27482 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27488 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27504 | 1 | — | 0380-user-definitions.js |
| openDefs | 27505 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27660 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27668 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27687 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27715 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27725 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27726 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27735 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27746 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27756 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27800 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27821 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27833 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27846 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27859 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27860 | 28 | — | 0400-history-search-selection.js |
| selKey | 27893 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27894 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27918 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27943 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27951 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27980 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27988 | 12 | — | 0400-history-search-selection.js |
| selMore | 28000 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28073 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28078 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28090 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28091 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28107 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28116 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28146 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28160 | 7 | — | 0410-memory-keys.js |
| showMemory | 28167 | 10 | — | 0410-memory-keys.js |
| memOp | 28183 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28202 | 1 | — | 0410-memory-keys.js |
| memRecall | 28211 | 3 | — | 0410-memory-keys.js |
| memAdd | 28216 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28285 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28302 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28307 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28324 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28334 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28340 | 5 | — | 0420-what-is-new.js |
| closeNews | 28347 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28348 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28404 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28427 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28428 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28431 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28442 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28444 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28473 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28483 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28488 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28497 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28547 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28549 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28565 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28574 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28583 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28601 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28623 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28641 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28650 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28667 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28670 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28676 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28685 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28695 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28706 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28731 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28735 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28742 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28763 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28764 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28778 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28784 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28790 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28805 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28909 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28916 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28944 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28950 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28959 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28966 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28973 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28975 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28981 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28986 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28991 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28992 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28993 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29002 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29007 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29018 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29025 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29049 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29052 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29069 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29100 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29107 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29110 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29113 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29117 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29128 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29147 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29369 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29387 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29389 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29397 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29400 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29409 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29416 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29423 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29451 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29452 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29456 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29468 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29482 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29544 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29577 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29665 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29678 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29715 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29717 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29719 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29722 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29729 | 1 | — | 0440-everyday-calculations.js |
| grown | 29732 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29734 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29813 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29815 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29854 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29861 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29863 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29864 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29866 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29866 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29868 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29870 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29873 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29877 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29877 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29879 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29881 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29885 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29898 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29902 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29903 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29907 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29966 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29976 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29986 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30084 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30158 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30207 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30284 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30328 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30338 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30397 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30406 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30434 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30480 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30495 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30499 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30505 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30511 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30560 | 4 | — | 0450-conversion.js |
| fuelTo | 30564 | 1 | — | 0450-conversion.js |
| fuelFrom | 30565 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30568 | 6 | — | 0450-conversion.js |
| unitKind | 30578 | 1 | — | 0450-conversion.js |
| convUnits | 30581 | 1 | — | 0450-conversion.js |
| unitShort | 30583 | 1 | — | 0450-conversion.js |
| unitName | 30585 | 1 | — | 0450-conversion.js |
| unitMeasures | 30587 | 1 | — | 0450-conversion.js |
| unitKindName | 30588 | 1 | — | 0450-conversion.js |
| unitGroup | 30590 | 1 | — | 0450-conversion.js |
| unitBeside | 30592 | 4 | — | 0450-conversion.js |
| plainText | 30602 | 1 | — | 0450-conversion.js |
| currencyPlaces | 30604 | 6 | — | 0450-conversion.js |
| currencySign | 30611 | 4 | — | 0450-conversion.js |
| unitFlag | 30616 | 1 | — | 0450-conversion.js |
| usualUnits | 30618 | 2 | — | 0450-conversion.js |
| unitParts | 30621 | 12 | — | 0450-conversion.js |
| unitFind | 30634 | 13 | — | 0450-conversion.js |
| pickUnit | 30648 | 33 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30691 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30693 | 5 | — | 0460-statistics-1.js |
| statNum | 30699 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30714 | 5 | — | 0460-statistics-1.js |
| statVal | 30723 | 4 | — | 0460-statistics-1.js |
| statPlain | 30735 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30746 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30758 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30770 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30783 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30790 | 4 | — | 0460-statistics-1.js |
| statMedian | 30800 | 1 | — | 0460-statistics-1.js |
| statSum | 30804 | 5 | — | 0460-statistics-1.js |
| statOne | 30810 | 17 | — | 0460-statistics-1.js |
| allSame | 30830 | 1 | — | 0460-statistics-1.js |
| statLine | 30833 | 17 | — | 0460-statistics-1.js |
| statR2 | 30852 | 10 | — | 0460-statistics-1.js |
| statModels | 30863 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30980 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30994 | 1 | — | 0460-statistics-1.js |
| notePut | 30995 | 1 | — | 0460-statistics-1.js |
| noteSum | 30996 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30997 | 21 | — | 0460-statistics-1.js |
| slipKey | 31046 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31048 | 155 | — | 0460-statistics-1.js |
| importDecode | 31218 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31235 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31256 | 7 | — | 0460-statistics-1.js |
| importParse | 31264 | 33 | — | 0460-statistics-1.js |
| importFailText | 31297 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31308 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31323 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31398 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31422 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31428 | 2 | — | 0460-statistics-1.js |
| noteWord | 31432 | 1 | — | 0460-statistics-1.js |
| noteUses | 31434 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31448 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32126 | 9 | — | 0460-statistics-1.js |
| DISTS | 32136 | 7 | — | 0460-statistics-1.js |
| distCheck | 32145 | 7 | — | 0460-statistics-1.js |
| distPdf | 32153 | 14 | — | 0460-statistics-1.js |
| distMoments | 32188 | 7 | — | 0470-statistics-2.js |
| distRange | 32195 | 8 | — | 0470-statistics-2.js |
| distExpr | 32209 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32226 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32269 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32297 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32313 | 8 | — | 0470-statistics-2.js |
| tickNum | 32321 | 1 | — | 0470-statistics-2.js |
| binStep | 32325 | 10 | — | 0470-statistics-2.js |
| statPoly | 32336 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32357 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32359 | 1 | — | 0470-statistics-2.js |
| statsNow | 32365 | 1 | — | 0470-statistics-2.js |
| statsWith | 32372 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32384 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32407 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32421 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 33163 | 5 | — | 0470-statistics-2.js |
| convertPane | 33170 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33177 | 242 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33625 | 1 | — | 0480-tools-1.js |
| toolMatches | 33626 | 6 | — | 0480-tools-1.js |
| toolTexts | 33637 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33650 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33659 | 4 | — | 0480-tools-1.js |
| toolMoment | 33668 | 1 | — | 0480-tools-1.js |
| toolCopy | 33669 | 1 | — | 0480-tools-1.js |
| toolKeep | 33670 | 1 | — | 0480-tools-1.js |
| toolMemo | 33672 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33673 | 1 | — | 0480-tools-1.js |
| itApi | 33674 | 8 | — | 0480-tools-1.js |
| loadCAD | 33683 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33689 | 4 | — | 0480-tools-1.js |
| cadApi | 33693 | 12 | — | 0480-tools-1.js |
| openCAD | 33705 | 4 | — | 0480-tools-1.js |
| pickCad | 33711 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33736 | 8 | — | 0480-tools-1.js |
| cadArrived | 33744 | 26 | — | 0480-tools-1.js |
| loadAR | 33771 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33774 | 4 | — | 0480-tools-1.js |
| arApi | 33780 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33787 | 3 | — | 0480-tools-1.js |
| loadTech | 33793 | 4 | — | 0480-tools-1.js |
| jsonOf | 33797 | 1 | — | 0480-tools-1.js |
| techApi | 33798 | 23 | — | 0480-tools-1.js |
| openTech | 33821 | 3 | — | 0480-tools-1.js |
| openToolLine | 33825 | 1 | — | 0480-tools-1.js |
| itKindOf | 33830 | 15 | — | 0480-tools-1.js |
| itWork | 33845 | 4 | — | 0480-tools-1.js |
| itPreview | 33850 | 8 | — | 0480-tools-1.js |
| itCommit | 33859 | 11 | — | 0480-tools-1.js |
| updateItBand | 33873 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33889 | 3 | — | 0480-tools-1.js |
| useTool | 33892 | 11 | — | 0480-tools-1.js |
| toolRow | 33903 | 5 | — | 0480-tools-1.js |
| openTools | 33908 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33974 | 2 | — | 0480-tools-1.js |
| PV | 33977 | 23 | — | 0480-tools-1.js |
| PHYS | 34002 | 144 | — | 0480-tools-1.js |
| sigDigits | 34147 | 8 | — | 0480-tools-1.js |
| sigRound | 34157 | 13 | — | 0480-tools-1.js |
| unitShow | 34171 | 1 | — | 0480-tools-1.js |
| supNum | 34172 | 1 | — | 0480-tools-1.js |
| unitDim | 34175 | 8 | — | 0480-tools-1.js |
| closedExpr | 34186 | 1 | — | 0480-tools-1.js |
| physValue | 34187 | 16 | — | 0480-tools-1.js |
| physParse | 34204 | 6 | — | 0480-tools-1.js |
| physSolve | 34216 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34263 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34460 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34461 | 1 | — | 0480-tools-1.js |
| prRng | 34464 | 5 | — | 0480-tools-1.js |
| prGcd | 34469 | 1 | — | 0480-tools-1.js |
| prQ | 34470 | 1 | — | 0480-tools-1.js |
| prQtext | 34471 | 1 | — | 0480-tools-1.js |
| prPoly | 34474 | 9 | — | 0480-tools-1.js |
| prMake | 34484 | 75 | — | 0480-tools-1.js |
| prSteps | 34560 | 1 | — | 0480-tools-1.js |
| prAsk | 34561 | 6 | — | 0480-tools-1.js |
| prAnswer | 34568 | 8 | — | 0480-tools-1.js |
| prParts | 34577 | 7 | — | 0480-tools-1.js |
| prJudge | 34585 | 23 | — | 0480-tools-1.js |
| prHint | 34609 | 11 | — | 0480-tools-1.js |
| prRedo | 34620 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34621 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34622 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34626 | 2 | — | 0480-tools-1.js |
| prIsIT | 34628 | 1 | — | 0480-tools-1.js |
| prSub | 34629 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34630 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34631 | 76 | — | 0480-tools-1.js |
| prAskIT | 34707 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34733 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34745 | 18 | — | 0480-tools-1.js |
| prHintIT | 34764 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34792 | 32 | — | 0480-tools-1.js |
| itGoName | 34940 | 6 | — | 0490-tools-2.js |
| itGo | 34946 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34951 | 23 | — | 0490-tools-2.js |
| openITIndex | 34974 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34988 | 13 | — | 0490-tools-2.js |
| prPrint | 35001 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35011 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35121 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35205 | 1 | — | 0490-tools-2.js |
| cardOf | 35214 | 1 | — | 0490-tools-2.js |
| levelName | 35215 | 1 | — | 0490-tools-2.js |
| openLearn | 35216 | 30 | — | 0490-tools-2.js |
| cardGraph | 35247 | 37 | — | 0490-tools-2.js |
| cardExample | 35288 | 18 | — | 0490-tools-2.js |
| cardSection | 35306 | 1 | — | 0490-tools-2.js |
| symLearned | 35323 | 1 | — | 0490-tools-2.js |
| symDictInto | 35324 | 25 | — | 0490-tools-2.js |
| symExample | 35353 | 7 | — | 0490-tools-2.js |
| symSlider | 35361 | 28 | — | 0490-tools-2.js |
| openSymCard | 35390 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35417 | 33 | — | 0490-tools-2.js |
| openCard | 35451 | 34 | — | 0490-tools-2.js |
| autoArgs | 35486 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35487 | 27 | — | 0490-tools-2.js |
| keyWhere | 35518 | 8 | — | 0490-tools-2.js |
| howShown | 35526 | 1 | — | 0490-tools-2.js |
| howGo | 35527 | 1 | — | 0490-tools-2.js |
| howRow | 35528 | 9 | — | 0490-tools-2.js |
| cardForLine | 35538 | 24 | — | 0490-tools-2.js |
| cardKeys | 35563 | 1 | — | 0490-tools-2.js |
| cardHow | 35568 | 7 | — | 0490-tools-2.js |
| lsE | 35576 | 1 | — | 0490-tools-2.js |
| lsS | 35577 | 1 | — | 0490-tools-2.js |
| ownText | 35579 | 1 | — | 0490-tools-2.js |
| lessonFill | 35590 | 10 | — | 0490-tools-2.js |
| prHow | 35602 | 1 | — | 0490-tools-2.js |
| unitSheet | 35605 | 10 | — | 0490-tools-2.js |
| newestLine | 35618 | 1 | — | 0490-tools-2.js |
| openToolId | 35619 | 1 | — | 0490-tools-2.js |
| open3dTry | 35620 | 7 | — | 0490-tools-2.js |
| needLine | 35627 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35628 | 36 | — | 0490-tools-2.js |
| openAppCard | 35664 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35683 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35688 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35696 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35708 | 8 | — | 0500-lists.js |
| openLists | 35716 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35740 | 2 | — | 0510-result-actions.js |
| copyActs | 35742 | 1 | — | 0510-result-actions.js |
| valueSheet | 35743 | 6 | — | 0510-result-actions.js |
| resultSheet | 35757 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35770 | 7 | — | 0510-result-actions.js |
| keepResult | 35784 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35959 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36167 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36210 | 1 | — | 0520-settings.js |
| updateChips | 36211 | 12 | — | 0520-settings.js |
| fitBar | 36231 | 6 | — | 0520-settings.js |
| fitEntry | 36256 | 27 | — | 0520-settings.js |
| fieldInSight | 36285 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36295 | 10 | — | 0520-settings.js |
| precisionOther | 36306 | 6 | — | 0520-settings.js |
| cycle | 36312 | 7 | — | 0520-settings.js |
| quickNow | 36323 | 1 | — | 0520-settings.js |
| quickSheet | 36324 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36346 | 6 | — | 0520-settings.js |
| saveSettings | 36357 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36375 | 5 | — | 0530-about.js |
| shareApp | 36381 | 6 | — | 0530-about.js |
| sendFeedback | 36389 | 9 | — | 0530-about.js |
| openAbout | 36398 | 51 | — | 0530-about.js |
| loadLicenses | 36450 | 10 | — | 0530-about.js |
| openLicenses | 36460 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36489 | 1 | — | 0540-pro.js |
| proPrompt | 36495 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36532 | 5 | — | 0540-pro.js |
| openTerms | 36540 | 1 | — | 0540-pro.js |
| cautionLine | 36546 | 4 | — | 0540-pro.js |
| joinSentences | 36551 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36556 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36568 | 1 | — | 0540-pro.js |
| PRO_LINE | 36570 | 24 | — | 0540-pro.js |
| PRO_INFO | 36595 | 32 | — | 0540-pro.js |
| proFeatures | 36631 | 7 | — | 0540-pro.js |
| proIco | 36661 | 6 | — | 0540-pro.js |
| freeFeatures | 36668 | 6 | — | 0540-pro.js |
| openPro | 36674 | 7 | — | 0540-pro.js |
| proStrip | 36685 | 18 | — | 0540-pro.js |
| fillPro | 36703 | 78 | — | 0540-pro.js |
| buyPro | 36781 | 4 | — | 0540-pro.js |
| restorePro | 36785 | 5 | — | 0540-pro.js |
| proChanged | 36791 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36807 | 30 | — | 0550-export.js |
| plainNumber | 36842 | 4 | — | 0550-export.js |
| clearHistImport | 36854 | 4 | histImport | 0550-export.js |
| importHistory | 36858 | 6 | histImport | 0550-export.js |
| csvContext | 36879 | 6 | — | 0550-export.js |
| readContext | 36885 | 13 | — | 0550-export.js |
| mapSnapshot | 36898 | 1 | — | 0550-export.js |
| fitFormOk | 36903 | 1 | — | 0550-export.js |
| histArith | 36904 | 1 | — | 0550-export.js |
| histValueOk | 36905 | 1 | — | 0550-export.js |
| saysExact | 36908 | 1 | — | 0550-export.js |
| keptValueOk | 36909 | 1 | — | 0550-export.js |
| histDec | 36917 | 1 | — | 0550-export.js |
| histKindCell | 36925 | 1 | — | 0550-export.js |
| histValueCell | 36933 | 1 | — | 0550-export.js |
| histSolFits | 36936 | 9 | — | 0550-export.js |
| histValueFits | 36948 | 21 | — | 0550-export.js |
| histToolFromFile | 36973 | 15 | — | 0550-export.js |
| exprForm | 36992 | 1 | — | 0550-export.js |
| histKeyExpr | 36993 | 1 | — | 0550-export.js |
| histFromComma | 36995 | 7 | — | 0550-export.js |
| histFromFile | 37006 | 6 | — | 0550-export.js |
| histExprFromFile | 37015 | 4 | — | 0550-export.js |
| histMinute | 37021 | 1 | — | 0550-export.js |
| histFileSame | 37034 | 23 | — | 0550-export.js |
| histAnswerKey | 37060 | 6 | — | 0550-export.js |
| histSameLine | 37069 | 2 | — | 0550-export.js |
| renumberRead | 37075 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37090 | 6 | — | 0550-export.js |
| parseHistoryFile | 37097 | 94 | — | 0550-export.js |
| histCsvKey | 37216 | 1 | — | 0550-export.js |
| readHistoryFile | 37225 | 85 | histPinned | 0550-export.js |
| historyFileText | 37314 | 1 | — | 0550-export.js |
| exportHistory | 37317 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37348 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37353 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37361 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37371 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37377 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37386 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37404 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37434 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37457 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37464 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37501 | 7 | — | 0570-back-pause.js |
| resetKeys | 37512 | 5 | — | 0570-back-pause.js |
| resetSheet | 37517 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37542 | 12 | — | 0570-back-pause.js |
| undoReady | 37556 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37560 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37562 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37565 | 7 | — | 0570-back-pause.js |
| resetAll | 37572 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37602 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37611 | 23 | — | 0570-back-pause.js |
| defsOf | 37634 | 1 | — | 0570-back-pause.js |
| namesGone | 37636 | 10 | — | 0570-back-pause.js |
| putBackLater | 37649 | 7 | — | 0570-back-pause.js |
| lostSheet | 37658 | 10 | — | 0570-back-pause.js |
| resetUndo | 37668 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37729 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37738 | 4 | — | 0570-back-pause.js |
| plainObj | 37742 | 1 | — | 0570-back-pause.js |
| keptInner | 37744 | 1 | — | 0570-back-pause.js |
| nameOk | 37746 | 1 | — | 0570-back-pause.js |
| textOk | 37747 | 1 | — | 0570-back-pause.js |
| defVarOk | 37748 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37749 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37752 | 2 | — | 0570-back-pause.js |
| backupValue | 37755 | 57 | — | 0570-back-pause.js |
| backupCheck | 37815 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37864 | 4 | — | 0570-back-pause.js |
| utf8Size | 37889 | 10 | — | 0570-back-pause.js |
| megabytes | 37899 | 1 | — | 0570-back-pause.js |
| groupedInt | 37900 | 1 | — | 0570-back-pause.js |
| backupOver | 37902 | 35 | — | 0570-back-pause.js |
| backupData | 37938 | 24 | — | 0570-back-pause.js |
| backupExport | 37962 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37999 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38013 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38031 | 13 | — | 0570-back-pause.js |
| backupArrived | 38045 | 7 | — | 0570-back-pause.js |
| backupSheet | 38053 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38083 | 1 | — | 0570-back-pause.js |
| defineEach | 38085 | 13 | — | 0570-back-pause.js |
| backupApply | 38098 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38149 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38150 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38183 | 3 | — | 0580-boot.js |
| activeSkin | 38186 | 1 | — | 0580-boot.js |
| skinFace | 38188 | 6 | — | 0580-boot.js |
| openSettingAt | 38195 | 8 | — | 0580-boot.js |
| openThemes | 38204 | 5 | — | 0580-boot.js |
| closeSkinTip | 38214 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38215 | 21 | skinTip | 0580-boot.js |
| tellBars | 38239 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38249 | 7 | — | 0580-boot.js |
| addKeyHint | 38257 | 4 | — | 0580-boot.js |
| syncKeyHints | 38261 | 6 | — | 0580-boot.js |
| fitKeyHints | 38269 | 13 | — | 0580-boot.js |
| applyTheme | 38283 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38314 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38339 | 19 | — | 0580-boot.js |
| chooseLanguage | 38361 | 5 | — | 0580-boot.js |
| langAutoLabel | 38367 | 5 | — | 0580-boot.js |
| langAutoNote | 38372 | 1 | — | 0580-boot.js |
| setLanguage | 38373 | 25 | — | 0580-boot.js |
| boot | 38422 | 29 | — | 0580-boot.js |
| startupMark | 38456 | 8 | — | 0580-boot.js |
| startEngine | 38464 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
