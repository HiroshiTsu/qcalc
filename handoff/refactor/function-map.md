# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,870、ページの関数の一番上の関数 1,704、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23792 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31801 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30832 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25208 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5487 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23536 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32557 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26650 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28651 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14299 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35310 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17256 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25863 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22621 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9365 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33615 | 189 | tools | 0480-tools-1.js |
| build3d | 19929 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21614 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20699 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17479 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22413 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11782 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30432 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27019 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33364 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16999 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18042 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4926 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16751 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 15002 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11951 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28885 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11106 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27200 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8482 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27313 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30705 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 55 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13048 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37497 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5418 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5418 | 3 | 2 | commit, commitWork |
| skinTip | 37562 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5418 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12440 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13048 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36200 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 920 | 44 | 1 | applyNumFmt |
| commaMode | 920 | 34 | 1 | applyNumFmt |
| engineReady | 3516 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1197 | 6 | 1 | proChanged |
| keysFolded | 2356 | 6 | 1 | foldKeys |
| rpnKeys | 2267 | 5 | 1 | buildKeypad |
| dualKeys | 2312 | 5 | 1 | applyDualKeys |
| histTouching | 1835 | 4 | 1 | histTouchEnd |
| digitsSeen | 28077 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 35714 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3516 | 2 | 1 | exprChanged |
| busyTimer | 5418 | 2 | 1 | commitWork |
| flashTimer | 5780 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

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
| fitLowKeys | 3342 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3376 | 1 | — | 0086-key-modes.js |
| kmParen | 3378 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3384 | 5 | — | 0086-key-modes.js |
| kmBuild | 3389 | 12 | — | 0086-key-modes.js |
| kmTitle | 3401 | 1 | — | 0086-key-modes.js |
| kmChoose | 3402 | 5 | — | 0086-key-modes.js |
| kmSet | 3407 | 4 | — | 0086-key-modes.js |
| kmSync | 3412 | 22 | — | 0086-key-modes.js |
| kmLeave | 3435 | 1 | — | 0086-key-modes.js |
| focusExpr | 3436 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3450 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3469 | 9 | — | 0090-elements-2.js |
| givenExpr | 3485 | 21 | — | 0090-elements-2.js |
| normalizeField | 3506 | 7 | — | 0090-elements-2.js |
| noteField | 3523 | 9 | — | 0090-elements-2.js |
| stepField | 3532 | 13 | — | 0090-elements-2.js |
| syncTyping | 3547 | 1 | — | 0090-elements-2.js |
| exprChanged | 3548 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3569 | 1 | — | 0090-elements-2.js |
| asRead | 3570 | 1 | — | 0090-elements-2.js |
| treeProblem | 3572 | 17 | — | 0090-elements-2.js |
| isOpen | 3590 | 1 | — | 0090-elements-2.js |
| updateMathView | 3594 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3627 | 9 | — | 0090-elements-2.js |
| mathMarks | 3639 | 9 | — | 0090-elements-2.js |
| naturalSource | 3652 | 8 | — | 0090-elements-2.js |
| revealAt | 3660 | 10 | — | 0090-elements-2.js |
| revealIn | 3671 | 5 | — | 0090-elements-2.js |
| inputNotes | 3708 | 75 | — | 0090-elements-2.js |
| withNotes | 3785 | 10 | — | 0090-elements-2.js |
| previewFor | 3797 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3822 | 9 | — | 0090-elements-2.js |
| previewRefs | 3834 | 9 | — | 0090-elements-2.js |
| runPreview | 3843 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3880 | 16 | — | 0090-elements-2.js |
| resultOf | 3898 | 1 | — | 0090-elements-2.js |
| shownText | 3899 | 6 | — | 0090-elements-2.js |
| displayResult | 3905 | 6 | — | 0090-elements-2.js |
| copyResultText | 3913 | 5 | — | 0090-elements-2.js |
| latexOf | 3921 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3955 | 20 | — | 0090-elements-2.js |
| ungroupText | 3977 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3983 | 4 | — | 0090-elements-2.js |
| resultText | 3987 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3998 | 40 | — | 0090-elements-2.js |
| supText | 4051 | 1 | — | 0090-elements-2.js |
| topApprox | 4053 | 13 | — | 0090-elements-2.js |
| resultLines | 4067 | 7 | — | 0090-elements-2.js |
| hasUnits | 4075 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4081 | 7 | — | 0090-elements-2.js |
| numberNodes | 4091 | 41 | — | 0090-elements-2.js |
| plainInto | 4133 | 14 | — | 0090-elements-2.js |
| groupText | 4153 | 14 | — | 0090-elements-2.js |
| mathWords | 4171 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4235 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4266 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4303 | 7 | — | 0090-elements-2.js |
| showResult | 4310 | 20 | — | 0090-elements-2.js |
| showReply | 4330 | 1 | — | 0090-elements-2.js |
| fitLines | 4333 | 33 | — | 0090-elements-2.js |
| isMathWord | 4369 | 1 | — | 0090-elements-2.js |
| mathResult | 4372 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4583 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4584 | 6 | — | 0090-elements-2.js |
| argName | 4670 | 8 | — | 0090-elements-2.js |
| argNames | 4678 | 1 | — | 0090-elements-2.js |
| kindText | 4679 | 7 | — | 0090-elements-2.js |
| localMessage | 4688 | 16 | — | 0090-elements-2.js |
| sayable | 4712 | 1 | — | 0090-elements-2.js |
| POLE | 4713 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4714 | 1 | — | 0090-elements-2.js |
| typedCall | 4716 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4720 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4731 | 1 | — | 0100-giac-1.js |
| casKind | 4735 | 4 | — | 0100-giac-1.js |
| lateReply | 4739 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4741 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4754 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4755 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4765 | 7 | — | 0100-giac-1.js |
| casHint | 4773 | 13 | — | 0100-giac-1.js |
| casLoad | 4789 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4793 | 9 | — | 0100-giac-1.js |
| casFailText | 4804 | 1 | — | 0100-giac-1.js |
| casPlain | 4811 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4812 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4817 | 6 | — | 0100-giac-1.js |
| casChecks | 4826 | 1 | — | 0100-giac-1.js |
| casSame | 4827 | 1 | — | 0100-giac-1.js |
| casClose | 4827 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4828 | 1 | — | 0100-giac-1.js |
| casCheck | 4828 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4835 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4865 | 21 | — | 0100-giac-1.js |
| casAngled | 4891 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4897 | 16 | — | 0100-giac-1.js |
| casSigned | 4916 | 9 | — | 0100-giac-1.js |
| casTry | 4926 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5074 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5097 | 64 | — | 0100-giac-1.js |
| whyNone | 5162 | 6 | — | 0100-giac-1.js |
| topArgs | 5169 | 10 | — | 0100-giac-1.js |
| orderNote | 5181 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5184 | 1 | — | 0100-giac-1.js |
| engineForm | 5185 | 1 | — | 0100-giac-1.js |
| exactAgain | 5196 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5207 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5245 | 15 | — | 0100-giac-1.js |
| quantityName | 5260 | 1 | — | 0100-giac-1.js |
| dimText | 5262 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5274 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5279 | 25 | — | 0100-giac-1.js |
| showPreview | 5312 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5324 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5325 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5326 | 36 | — | 0100-giac-1.js |
| inchHint | 5365 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5376 | 1 | — | 0100-giac-1.js |
| symbolNote | 5379 | 21 | — | 0100-giac-1.js |
| inchNote | 5400 | 10 | — | 0100-giac-1.js |
| cutMessage | 5411 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5432 | 1 | — | 0100-giac-1.js |
| fieldStep | 5433 | 1 | — | 0100-giac-1.js |
| later | 5434 | 1 | — | 0100-giac-1.js |
| waits | 5435 | 1 | — | 0100-giac-1.js |
| commit | 5455 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5474 | 7 | — | 0100-giac-1.js |
| exactCame | 5484 | 3 | — | 0100-giac-1.js |
| commitWork | 5487 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5772 | 1 | — | 0100-giac-1.js |
| keptStale | 5773 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5777 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5781 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5791 | 12 | — | 0100-giac-1.js |
| keepLine | 5803 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5844 | 20 | — | 0100-giac-1.js |
| releaseKept | 5866 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5898 | 1 | — | 0100-giac-1.js |
| keptCut | 5905 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5956 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5981 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6009 | 16 | — | 0100-giac-1.js |
| definitionMade | 6025 | 26 | — | 0100-giac-1.js |
| setInput | 6051 | 12 | — | 0100-giac-1.js |
| hasAns | 6069 | 1 | — | 0110-giac-2.js |
| ansResolved | 6070 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6091 | 7 | — | 0110-giac-2.js |
| announce | 6123 | 7 | — | 0110-giac-2.js |
| formBoxes | 6156 | 1 | — | 0110-giac-2.js |
| cfRow | 6158 | 1 | — | 0110-giac-2.js |
| cfCol | 6159 | 1 | — | 0110-giac-2.js |
| cfOp | 6160 | 1 | — | 0110-giac-2.js |
| cfBig | 6161 | 1 | — | 0110-giac-2.js |
| cfT | 6162 | 1 | — | 0110-giac-2.js |
| cfLbl | 6163 | 1 | — | 0110-giac-2.js |
| textWidth | 6263 | 1 | — | 0110-giac-2.js |
| cfTeX | 6265 | 1 | — | 0110-giac-2.js |
| renderTeX | 6266 | 4 | — | 0110-giac-2.js |
| scanBox | 6274 | 11 | — | 0110-giac-2.js |
| boxText | 6286 | 5 | — | 0110-giac-2.js |
| asUnknown | 6294 | 5 | — | 0110-giac-2.js |
| formUnknown | 6302 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6304 | 9 | — | 0110-giac-2.js |
| formVar | 6314 | 5 | — | 0110-giac-2.js |
| formValue | 6319 | 10 | — | 0110-giac-2.js |
| eqNames | 6330 | 4 | — | 0110-giac-2.js |
| countEq | 6334 | 1 | — | 0110-giac-2.js |
| formProblems | 6336 | 36 | — | 0110-giac-2.js |
| formMissing | 6373 | 9 | — | 0110-giac-2.js |
| openForm | 6383 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6506 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6568 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6592 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6642 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6646 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6681 | 7 | — | 0110-giac-2.js |
| showCellPos | 6688 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6693 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6722 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6732 | 1 | — | 0110-giac-2.js |
| buildEquations | 6733 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6767 | 2 | — | 0110-giac-2.js |
| removeEquation | 6769 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6780 | 6 | — | 0110-giac-2.js |
| eqSide | 6787 | 5 | — | 0110-giac-2.js |
| solveExpr | 6792 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6806 | 4 | — | 0110-giac-2.js |
| closeForm | 6810 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6822 | 4 | — | 0110-giac-2.js |
| focusBox | 6829 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6838 | 11 | — | 0110-giac-2.js |
| formEnter | 6852 | 17 | — | 0110-giac-2.js |
| formChanged | 6869 | 68 | — | 0110-giac-2.js |
| revealResult | 6941 | 14 | — | 0110-giac-2.js |
| formInsert | 6956 | 17 | — | 0110-giac-2.js |
| formCalculate | 6973 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7006 | 8 | — | 0110-giac-2.js |
| formRestore | 7014 | 8 | — | 0110-giac-2.js |
| formRemember | 7023 | 19 | — | 0110-giac-2.js |
| keepDraft | 7045 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7050 | 5 | — | 0110-giac-2.js |
| formStep | 7056 | 14 | — | 0110-giac-2.js |
| formClear | 7070 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7081 | 23 | — | 0110-giac-2.js |
| matrixCells | 7105 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7115 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7128 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7145 | 11 | — | 0110-giac-2.js |
| pasteValue | 7158 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7166 | 10 | — | 0110-giac-2.js |
| pastedValues | 7177 | 12 | — | 0110-giac-2.js |
| pasteText | 7191 | 6 | — | 0110-giac-2.js |
| clipApi | 7200 | 1 | — | 0110-giac-2.js |
| clipShow | 7203 | 4 | — | 0110-giac-2.js |
| clipLook | 7207 | 8 | — | 0110-giac-2.js |
| clipPaste | 7215 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7228 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7295 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7304 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7333 | 27 | — | 0110-giac-2.js |
| parseBlock | 7360 | 17 | — | 0110-giac-2.js |
| formPaste | 7377 | 42 | — | 0110-giac-2.js |
| splitTop | 7421 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7432 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7475 | 9 | — | 0110-giac-2.js |
| hasX | 7490 | 1 | — | 0110-giac-2.js |
| r6 | 7491 | 1 | — | 0110-giac-2.js |
| eqVars | 7492 | 4 | — | 0110-giac-2.js |
| formGraphable | 7496 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7516 | 12 | — | 0110-giac-2.js |
| around | 7528 | 1 | — | 0110-giac-2.js |
| pairText | 7529 | 1 | — | 0110-giac-2.js |
| formGraph | 7530 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7614 | 11 | — | 0120-giac-3.js |
| plotSystem | 7626 | 15 | — | 0120-giac-3.js |
| matrixRows | 7652 | 15 | — | 0120-giac-3.js |
| graphRoute | 7667 | 39 | — | 0120-giac-3.js |
| graphOf | 7706 | 23 | — | 0120-giac-3.js |
| graphLabel | 7730 | 2 | — | 0120-giac-3.js |
| plottable | 7737 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7746 | 1 | — | 0120-giac-3.js |
| beforeClose | 7748 | 4 | — | 0120-giac-3.js |
| selectBox | 7754 | 17 | — | 0120-giac-3.js |
| firstPart | 7773 | 1 | — | 0120-giac-3.js |
| referenceParts | 7787 | 1 | — | 0120-giac-3.js |
| referenceText | 7788 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7789 | 1 | — | 0120-giac-3.js |
| lineRefs | 7791 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7792 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7819 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7840 | 22 | — | 0120-giac-3.js |
| putAns | 7866 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7877 | 1 | — | 0120-giac-3.js |
| isOwnName | 7888 | 1 | — | 0120-giac-3.js |
| ansApart | 7889 | 1 | — | 0120-giac-3.js |
| ansFixed | 7890 | 12 | — | 0120-giac-3.js |
| ansNot | 7902 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7916 | 1 | — | 0120-giac-3.js |
| hasConstant | 7949 | 4 | — | 0120-giac-3.js |
| rowValue | 7954 | 9 | — | 0120-giac-3.js |
| insertText | 7966 | 1 | — | 0120-giac-3.js |
| wrapValue | 7967 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7970 | 7 | — | 0120-giac-3.js |
| roundHowText | 7978 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7984 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7990 | 1 | — | 0120-giac-3.js |
| sureZeros | 7995 | 5 | — | 0120-giac-3.js |
| farFrom | 8001 | 8 | — | 0120-giac-3.js |
| halfUlp | 8010 | 1 | — | 0120-giac-3.js |
| keptValue | 8018 | 9 | — | 0120-giac-3.js |
| applyUnc | 8029 | 1 | — | 0120-giac-3.js |
| settlePM | 8034 | 1 | — | 0120-giac-3.js |
| settleUnc | 8039 | 23 | — | 0120-giac-3.js |
| pmRight | 8079 | 1 | — | 0120-giac-3.js |
| lossKind | 8080 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8095 | 1 | — | 0120-giac-3.js |
| lossFound | 8099 | 18 | — | 0120-giac-3.js |
| settleLoss | 8119 | 35 | — | 0120-giac-3.js |
| lossPreview | 8156 | 6 | — | 0120-giac-3.js |
| decParts | 8164 | 1 | — | 0120-giac-3.js |
| sigDigits | 8166 | 1 | — | 0120-giac-3.js |
| roundSig | 8168 | 1 | — | 0120-giac-3.js |
| decAgree | 8170 | 1 | — | 0120-giac-3.js |
| curPrecision | 8172 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8176 | 1 | — | 0120-giac-3.js |
| ansBack | 8192 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8210 | 1 | — | 0120-giac-3.js |
| bigGet | 8216 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8219 | 1 | — | 0120-giac-3.js |
| bigTried | 8220 | 1 | — | 0120-giac-3.js |
| hpGet | 8221 | 1 | — | 0120-giac-3.js |
| selUnc | 8225 | 5 | — | 0120-giac-3.js |
| lineUsable | 8231 | 1 | — | 0120-giac-3.js |
| refApprox | 8233 | 7 | — | 0120-giac-3.js |
| refineRefs | 8244 | 36 | — | 0120-giac-3.js |
| askExact | 8286 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8294 | 10 | — | 0120-giac-3.js |
| knowSure | 8306 | 26 | — | 0120-giac-3.js |
| sureRefs | 8333 | 6 | — | 0120-giac-3.js |
| lineAgain | 8344 | 1 | — | 0120-giac-3.js |
| ungrouped | 8345 | 1 | — | 0120-giac-3.js |
| bigExact | 8346 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8387 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8399 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8405 | 4 | — | 0120-giac-3.js |
| insertResult | 8410 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8449 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8458 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8460 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8466 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8467 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8475 | 1 | — | 0120-giac-3.js |
| renderHistory | 8483 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8522 | 4 | — | 0120-giac-3.js |
| drawOlder | 8526 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8541 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8545 | 12 | — | 0120-giac-3.js |
| historyItem | 8558 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8621 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8647 | 16 | — | 0120-giac-3.js |
| oneItems | 8670 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8671 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8672 | 11 | — | 0120-giac-3.js |
| oneLines | 8683 | 14 | — | 0120-giac-3.js |
| edgeFade | 8699 | 6 | — | 0120-giac-3.js |
| fadeSel | 8709 | 1 | — | 0120-giac-3.js |
| fadesIn | 8710 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8723 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8735 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8766 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8818 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8819 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8827 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8862 | 1 | — | 0120-giac-3.js |
| historyMenu | 8863 | 93 | — | 0120-giac-3.js |
| functionOfX | 8959 | 8 | — | 0120-giac-3.js |
| outerParens | 8968 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8987 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9046 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9056 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9066 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9079 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9083 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9095 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9097 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9110 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9113 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9133 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9139 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9140 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9147 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9177 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9178 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9182 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9200 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9318 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9365 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9556 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9618 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9653 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9674 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10788 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10802 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10805 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10811 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10812 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10829 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10833 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10834 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10846 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10856 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10918 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10958 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11090 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11132 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11139 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11140 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11152 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11153 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11154 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11155 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11161 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11187 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11198 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11212 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11280 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11322 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11331 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11340 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11349 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11359 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11375 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11383 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11389 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11405 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11410 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11422 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11423 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11425 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11428 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11434 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11447 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11448 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11450 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11457 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11475 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11486 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11491 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11505 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11521 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11528 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11536 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11537 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11586 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11588 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11632 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11650 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11658 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11679 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11680 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11693 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11709 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11743 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11757 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11764 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11765 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11777 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11782 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11943 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11953 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11971 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11980 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12001 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12007 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12028 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12034 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12044 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12059 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12091 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12096 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12135 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12165 | 4 | — | 0150-a-line-of-the.js |
| layers | 12169 | 17 | — | 0150-a-line-of-the.js |
| panel | 12188 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12233 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12308 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12316 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12333 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12384 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12414 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12441 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12446 | 14 | — | 0160-examples.js |
| runStarter | 12460 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12470 | 1 | — | 0160-examples.js |
| useExample | 12612 | 4 | — | 0160-examples.js |
| openExamples | 12616 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12650 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12690 | 7 | — | 0170-catalogs.js |
| catName | 12734 | 1 | — | 0170-catalogs.js |
| openCatalog | 12887 | 68 | — | 0170-catalogs.js |
| localName | 12960 | 8 | — | 0170-catalogs.js |
| catalogRow | 12968 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13008 | 6 | — | 0170-catalogs.js |
| argSep | 13016 | 1 | — | 0170-catalogs.js |
| syntaxText | 13017 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13028 | 4 | — | 0170-catalogs.js |
| useItem | 13032 | 5 | — | 0170-catalogs.js |
| unitText | 13074 | 5 | — | 0170-catalogs.js |
| loadSugData | 13079 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13086 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13114 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13130 | 15 | — | 0170-catalogs.js |
| unitsIn | 13147 | 14 | — | 0170-catalogs.js |
| unitNote | 13161 | 1 | — | 0170-catalogs.js |
| conversionChips | 13200 | 13 | — | 0170-catalogs.js |
| nameChips | 13215 | 40 | — | 0170-catalogs.js |
| unitCategory | 13256 | 4 | — | 0170-catalogs.js |
| showSuggest | 13260 | 11 | — | 0170-catalogs.js |
| applySuggest | 13272 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13299 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13341 | 62 | — | 0170-catalogs.js |
| argContext | 13409 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13427 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13464 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13496 | 1 | — | 0180-plot.js |
| topParts | 13498 | 12 | — | 0180-plot.js |
| topEquals | 13511 | 9 | — | 0180-plot.js |
| polarText | 13521 | 1 | — | 0180-plot.js |
| lineItems | 13523 | 28 | — | 0180-plot.js |
| equal2dKey | 13555 | 1 | — | 0180-plot.js |
| equal2dFor | 13556 | 9 | — | 0180-plot.js |
| plotItems | 13565 | 7 | — | 0180-plot.js |
| itemDefines | 13575 | 1 | — | 0180-plot.js |
| boxKind | 13590 | 1 | — | 0180-plot.js |
| tRange | 13592 | 1 | — | 0180-plot.js |
| sampleCurve | 13594 | 28 | — | 0180-plot.js |
| marchCells | 13624 | 48 | — | 0180-plot.js |
| gridAxis | 13672 | 1 | — | 0180-plot.js |
| computeImplicit | 13674 | 50 | — | 0180-plot.js |
| implicitWindow | 13725 | 8 | — | 0180-plot.js |
| shownExpr | 13736 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13748 | 1 | — | 0190-sliders.js |
| fkLetters | 13751 | 4 | — | 0190-sliders.js |
| sliderLetters | 13755 | 10 | — | 0190-sliders.js |
| withSliders | 13766 | 4 | — | 0190-sliders.js |
| sliderOf | 13773 | 9 | — | 0190-sliders.js |
| sliderSet | 13782 | 5 | — | 0190-sliders.js |
| sliderValues | 13787 | 5 | — | 0190-sliders.js |
| sliderShown | 13792 | 1 | — | 0190-sliders.js |
| sliderBox | 13795 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13923 | 22 | — | 0190-sliders.js |
| sliderGif | 13947 | 39 | — | 0190-sliders.js |
| frameWithBand | 13987 | 12 | — | 0190-sliders.js |
| closedCurve | 14001 | 6 | — | 0190-sliders.js |
| selfCrossings | 14013 | 35 | — | 0190-sliders.js |
| crossesItself | 14048 | 38 | — | 0190-sliders.js |
| polarCover | 14095 | 40 | — | 0190-sliders.js |
| overlapShare | 14135 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14175 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14206 | 1 | — | 0190-sliders.js |
| curveValue | 14207 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14225 | 23 | — | 0190-sliders.js |
| computeCurves | 14248 | 12 | — | 0190-sliders.js |
| curvesBox | 14261 | 8 | — | 0190-sliders.js |
| drawCurves | 14269 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14289 | 10 | — | 0190-sliders.js |
| openPlot | 14299 | 212 | — | 0190-sliders.js |
| openPlotWith | 14519 | 30 | — | 0190-sliders.js |
| askEngine | 14554 | 4 | — | 0190-sliders.js |
| askNumber | 14563 | 4 | — | 0190-sliders.js |
| askText | 14569 | 1 | — | 0190-sliders.js |
| withoutC | 14573 | 8 | — | 0190-sliders.js |
| applyPending | 14582 | 45 | — | 0190-sliders.js |
| compute | 14627 | 98 | — | 0190-sliders.js |
| autoView | 14725 | 50 | — | 0190-sliders.js |
| ctlRoom | 14776 | 4 | — | 0190-sliders.js |
| withoutRoom | 14781 | 5 | — | 0190-sliders.js |
| gifRoom | 14787 | 5 | — | 0190-sliders.js |
| niceStep | 14792 | 6 | — | 0190-sliders.js |
| fmt | 14799 | 7 | — | 0190-sliders.js |
| gridValues | 14808 | 8 | — | 0190-sliders.js |
| viewOk | 14817 | 4 | — | 0190-sliders.js |
| draw | 14821 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14932 | 27 | — | 0190-sliders.js |
| shortValue | 14961 | 10 | — | 0190-sliders.js |
| zoom | 14971 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15002 | 134 | — | 0190-sliders.js |
| showPoint | 15136 | 22 | — | 0190-sliders.js |
| setItems | 15159 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15191 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15239 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15240 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15245 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15261 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15265 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15266 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15281 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15310 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15320 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15341 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15393 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15398 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15404 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15415 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15426 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15436 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15462 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15478 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15499 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15513 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15532 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15552 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15565 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15594 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15599 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15622 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15642 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15665 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15671 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15678 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15697 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15728 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15740 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15753 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15755 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15760 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15766 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15767 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15769 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15770 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15777 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15788 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15816 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15884 | 62 | — | 0230-area.js |
| syncAreaBox | 15947 | 8 | — | 0230-area.js |
| setAreaOpen | 15957 | 11 | — | 0230-area.js |
| revToggled | 15970 | 11 | — | 0230-area.js |
| revFailed | 15989 | 6 | — | 0230-area.js |
| revLit | 15995 | 1 | — | 0230-area.js |
| revTo3d | 15996 | 25 | — | 0230-area.js |
| revHint | 16023 | 13 | — | 0230-area.js |
| revReady | 16038 | 7 | — | 0230-area.js |
| buildShapes | 16049 | 27 | — | 0230-area.js |
| buildShapes2d | 16076 | 1 | — | 0230-area.js |
| drawShape2d | 16079 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16091 | 23 | — | 0230-area.js |
| areaG | 16114 | 1 | — | 0230-area.js |
| areaTyped | 16118 | 1 | — | 0230-area.js |
| areaPairChanged | 16119 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16191 | 16 | — | 0230-area.js |
| findCrossings | 16211 | 35 | — | 0230-area.js |
| crossingsOver | 16249 | 12 | — | 0230-area.js |
| niceNumber | 16263 | 14 | — | 0230-area.js |
| short | 16277 | 1 | — | 0230-area.js |
| splitRoots | 16279 | 8 | — | 0230-area.js |
| computeArea | 16290 | 11 | — | 0230-area.js |
| areaNotDrawn | 16302 | 10 | — | 0230-area.js |
| areaKey | 16313 | 4 | — | 0230-area.js |
| showAreaMode | 16317 | 7 | — | 0230-area.js |
| setAreaMode | 16324 | 11 | — | 0230-area.js |
| revealArea | 16336 | 9 | — | 0230-area.js |
| computeAreaOnly | 16346 | 75 | — | 0230-area.js |
| seriesY | 16423 | 11 | — | 0230-area.js |
| drawArea | 16434 | 88 | — | 0230-area.js |
| fmtK | 16523 | 5 | — | 0230-area.js |
| revState | 16529 | 4 | — | 0230-area.js |
| revUndoable | 16533 | 12 | — | 0230-area.js |
| revRestore | 16545 | 7 | — | 0230-area.js |
| revOpen | 16553 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16572 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16573 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16575 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16580 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16592 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16595 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16610 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16644 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16651 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16659 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16680 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16690 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16694 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16749 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16751 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16889 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16916 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16999 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17145 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17177 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17190 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17206 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17207 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17209 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17221 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17234 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17241 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17245 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17256 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17462 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17479 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17644 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17662 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17665 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17689 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17709 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17716 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17741 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17754 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17820 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17933 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17968 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17981 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18011 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18033 | 1 | — | 0260-volume.js |
| shapeTo3d | 18035 | 7 | — | 0260-volume.js |
| buildVolume3d | 18042 | 143 | — | 0260-volume.js |
| volumeAuto | 18187 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18199 | 6 | — | 0260-volume.js |
| drawSphere | 18207 | 26 | — | 0260-volume.js |
| clearVolume | 18234 | 8 | — | 0260-volume.js |
| setVolumeShade | 18244 | 15 | — | 0260-volume.js |
| solidNow | 18267 | 7 | — | 0260-volume.js |
| showSolidValues | 18274 | 17 | — | 0260-volume.js |
| solidRefresh | 18292 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18297 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18304 | 30 | — | 0260-volume.js |
| volumeSetup | 18335 | 10 | — | 0260-volume.js |
| realRegion | 18355 | 10 | — | 0260-volume.js |
| findRealRegion | 18365 | 58 | — | 0260-volume.js |
| signChanges | 18424 | 9 | — | 0260-volume.js |
| polar | 18433 | 1 | — | 0260-volume.js |
| regionExpr | 18436 | 6 | — | 0260-volume.js |
| regionNumeric | 18444 | 10 | — | 0260-volume.js |
| regionDigits | 18455 | 1 | — | 0260-volume.js |
| regionExact | 18461 | 1 | — | 0260-volume.js |
| regionIntegral | 18464 | 9 | — | 0260-volume.js |
| aboutValue | 18474 | 1 | — | 0260-volume.js |
| computeVolume | 18477 | 32 | — | 0260-volume.js |
| encOffer | 18512 | 9 | — | 0260-volume.js |
| computeSurface | 18523 | 64 | — | 0260-volume.js |
| encD | 18610 | 1 | — | 0260-volume.js |
| encGrid | 18612 | 5 | — | 0260-volume.js |
| encParts | 18618 | 22 | — | 0260-volume.js |
| encEdge | 18642 | 14 | — | 0260-volume.js |
| nearSimples | 18657 | 12 | — | 0260-volume.js |
| nearSimple | 18669 | 1 | — | 0260-volume.js |
| shiftSq | 18671 | 1 | — | 0260-volume.js |
| encValues | 18673 | 1 | — | 0260-volume.js |
| encRound | 18675 | 39 | — | 0260-volume.js |
| encRect | 18716 | 33 | — | 0260-volume.js |
| encSum | 18751 | 28 | — | 0260-volume.js |
| encNumeric | 18781 | 6 | — | 0260-volume.js |
| encText | 18788 | 12 | — | 0260-volume.js |
| encExpr | 18802 | 13 | — | 0260-volume.js |
| encIntegral | 18817 | 20 | — | 0260-volume.js |
| encRegion | 18840 | 34 | — | 0260-volume.js |
| computeEnclosed | 18875 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18965 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18966 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18979 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18991 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19012 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19014 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19114 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19187 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19204 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19204 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19206 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19213 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19228 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19236 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19242 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19276 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19286 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19298 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19382 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19388 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19397 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19476 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19478 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19487 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19512 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19543 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19609 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19629 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19642 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19653 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19654 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19660 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19718 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19719 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19719 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19720 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19721 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19722 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19723 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19760 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19774 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19775 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19781 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19805 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19814 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19849 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19856 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19859 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19866 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19884 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19890 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19916 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19923 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19928 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19929 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20117 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20130 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20180 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20188 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20204 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20238 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20256 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20257 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20264 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20270 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20282 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20287 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20302 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20321 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20342 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20392 | 10 | — | 0290-3d-plot-1.js |
| labText | 20403 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20406 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20407 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20418 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20433 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20438 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20457 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20472 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20501 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20503 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20505 | 1 | — | 0290-3d-plot-1.js |
| digits | 20507 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20517 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20521 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20528 | 29 | — | 0290-3d-plot-1.js |
| digText | 20558 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20567 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20569 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20571 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20575 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20587 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20667 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20676 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20692 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20699 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20872 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20899 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20928 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20949 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20961 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20974 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20987 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21045 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21048 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21077 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21155 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21186 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21227 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21272 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21279 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21285 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21294 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21299 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21305 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21306 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21307 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21311 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21312 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21313 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21321 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21373 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21397 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21454 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21484 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21517 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21541 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21548 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21607 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21614 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21825 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21844 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21887 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21890 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21891 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21893 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21897 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21903 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22018 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22067 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22087 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22222 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22235 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22292 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22413 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22578 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22621 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22822 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22843 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22845 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22856 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22875 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22906 | 1 | — | 0310-3d-plot-3.js |
| pp | 22908 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22911 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22918 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22928 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22935 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22973 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23013 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23021 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23028 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23058 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23060 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23067 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23084 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23098 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23173 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23288 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23358 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23387 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23440 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23465 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23524 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23536 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23788 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23792 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24579 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24592 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24613 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24644 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24864 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24865 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24867 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24876 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24877 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24879 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24882 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24883 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24889 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24900 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24901 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24914 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24947 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24981 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25004 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25028 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25048 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25065 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25070 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25076 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25090 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25091 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25108 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25134 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25145 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25169 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25182 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25208 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25748 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25754 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25756 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25775 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25833 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25837 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25843 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25851 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25863 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26065 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26127 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26130 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26133 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26134 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26135 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26161 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26168 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26180 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26189 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26209 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26232 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26238 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26242 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26261 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26299 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26343 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26377 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26380 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26386 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26388 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26400 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26413 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26425 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26436 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26455 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26468 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26490 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26497 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26509 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26514 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26559 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26587 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26602 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26650 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26870 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26895 | 14 | — | 0380-user-definitions.js |
| noteNames | 26910 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26929 | 8 | — | 0380-user-definitions.js |
| noArgument | 26938 | 1 | — | 0380-user-definitions.js |
| savedForm | 26940 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26945 | 30 | — | 0380-user-definitions.js |
| renameDef | 26979 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26990 | 5 | — | 0380-user-definitions.js |
| defsNow | 26996 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27002 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27018 | 1 | — | 0380-user-definitions.js |
| openDefs | 27019 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27174 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27182 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27201 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27229 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27239 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27240 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27249 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27260 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27270 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27314 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27335 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27347 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27360 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27373 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27374 | 28 | — | 0400-history-search-selection.js |
| selKey | 27407 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27408 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27432 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27457 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27465 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27494 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27502 | 12 | — | 0400-history-search-selection.js |
| selMore | 27514 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27587 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27592 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27604 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27605 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27621 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27630 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27660 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27674 | 7 | — | 0410-memory-keys.js |
| showMemory | 27681 | 10 | — | 0410-memory-keys.js |
| memOp | 27697 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27715 | 3 | — | 0410-memory-keys.js |
| memAdd | 27720 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27789 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27806 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27811 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27828 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27838 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27844 | 5 | — | 0420-what-is-new.js |
| closeNews | 27851 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27852 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27908 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27931 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27932 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27935 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27946 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27948 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27977 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27987 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27992 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28001 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28051 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28053 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28069 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28078 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28087 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28105 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28127 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28145 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28154 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28171 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28174 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28180 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28189 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28199 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28210 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28235 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28239 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28246 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28267 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28268 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28282 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28288 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28294 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28309 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28413 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28420 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28448 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28454 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28463 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28470 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28477 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28479 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28485 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28490 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28495 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28496 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28497 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28506 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28511 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28522 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28529 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28553 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28556 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28573 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28604 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28611 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28614 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28617 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28621 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28632 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28651 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28870 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28888 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28890 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28898 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28901 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28910 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28917 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28924 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28952 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28953 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28957 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28969 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28983 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29045 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29078 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29166 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29179 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29216 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29218 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29220 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29223 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29230 | 1 | — | 0440-everyday-calculations.js |
| grown | 29233 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29235 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29314 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29316 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29355 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29362 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29364 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29365 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29367 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29367 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29374 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29378 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29378 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29380 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29381 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29382 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29384 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29386 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29399 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29403 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29404 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29408 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29467 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29477 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29487 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29585 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29659 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29708 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29785 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29825 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29831 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29889 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29896 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29898 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29918 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29919 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29920 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29922 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29925 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29926 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29972 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29987 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29991 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29997 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30003 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30052 | 4 | — | 0450-conversion.js |
| fuelTo | 30056 | 1 | — | 0450-conversion.js |
| fuelFrom | 30057 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30060 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30079 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30081 | 5 | — | 0460-statistics-1.js |
| statNum | 30087 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30102 | 5 | — | 0460-statistics-1.js |
| statVal | 30111 | 4 | — | 0460-statistics-1.js |
| statPlain | 30123 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30134 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30146 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30158 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30171 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30178 | 4 | — | 0460-statistics-1.js |
| statMedian | 30188 | 1 | — | 0460-statistics-1.js |
| statSum | 30192 | 5 | — | 0460-statistics-1.js |
| statOne | 30198 | 17 | — | 0460-statistics-1.js |
| allSame | 30218 | 1 | — | 0460-statistics-1.js |
| statLine | 30221 | 17 | — | 0460-statistics-1.js |
| statR2 | 30240 | 10 | — | 0460-statistics-1.js |
| statModels | 30251 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30368 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30381 | 21 | — | 0460-statistics-1.js |
| slipKey | 30430 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30432 | 155 | — | 0460-statistics-1.js |
| importDecode | 30602 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30619 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30640 | 7 | — | 0460-statistics-1.js |
| importParse | 30648 | 33 | — | 0460-statistics-1.js |
| importFailText | 30681 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30692 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30707 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30782 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30806 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30812 | 2 | — | 0460-statistics-1.js |
| noteWord | 30816 | 1 | — | 0460-statistics-1.js |
| noteUses | 30818 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30832 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31506 | 9 | — | 0460-statistics-1.js |
| DISTS | 31516 | 7 | — | 0460-statistics-1.js |
| distCheck | 31525 | 7 | — | 0460-statistics-1.js |
| distPdf | 31533 | 14 | — | 0460-statistics-1.js |
| distMoments | 31568 | 7 | — | 0470-statistics-2.js |
| distRange | 31575 | 8 | — | 0470-statistics-2.js |
| distExpr | 31589 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31606 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31649 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31677 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31693 | 8 | — | 0470-statistics-2.js |
| tickNum | 31701 | 1 | — | 0470-statistics-2.js |
| binStep | 31705 | 10 | — | 0470-statistics-2.js |
| statPoly | 31716 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31737 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31739 | 1 | — | 0470-statistics-2.js |
| statsNow | 31745 | 1 | — | 0470-statistics-2.js |
| statsWith | 31752 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31764 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31787 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31801 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32543 | 5 | — | 0470-statistics-2.js |
| convertPane | 32550 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32557 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32987 | 1 | — | 0480-tools-1.js |
| toolMatches | 32988 | 6 | — | 0480-tools-1.js |
| toolTexts | 32999 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33012 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33021 | 4 | — | 0480-tools-1.js |
| toolMoment | 33030 | 1 | — | 0480-tools-1.js |
| toolCopy | 33031 | 1 | — | 0480-tools-1.js |
| toolKeep | 33032 | 1 | — | 0480-tools-1.js |
| toolMemo | 33034 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33035 | 1 | — | 0480-tools-1.js |
| itApi | 33036 | 8 | — | 0480-tools-1.js |
| loadCAD | 33045 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33051 | 4 | — | 0480-tools-1.js |
| cadApi | 33055 | 12 | — | 0480-tools-1.js |
| openCAD | 33067 | 4 | — | 0480-tools-1.js |
| pickCad | 33073 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33098 | 8 | — | 0480-tools-1.js |
| cadArrived | 33106 | 26 | — | 0480-tools-1.js |
| loadAR | 33133 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33136 | 4 | — | 0480-tools-1.js |
| arApi | 33142 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33149 | 3 | — | 0480-tools-1.js |
| loadTech | 33155 | 4 | — | 0480-tools-1.js |
| jsonOf | 33159 | 1 | — | 0480-tools-1.js |
| techApi | 33160 | 23 | — | 0480-tools-1.js |
| openTech | 33183 | 3 | — | 0480-tools-1.js |
| openToolLine | 33187 | 1 | — | 0480-tools-1.js |
| itKindOf | 33192 | 15 | — | 0480-tools-1.js |
| itWork | 33207 | 4 | — | 0480-tools-1.js |
| itPreview | 33212 | 8 | — | 0480-tools-1.js |
| itCommit | 33221 | 11 | — | 0480-tools-1.js |
| updateItBand | 33235 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33251 | 3 | — | 0480-tools-1.js |
| useTool | 33254 | 11 | — | 0480-tools-1.js |
| toolRow | 33265 | 5 | — | 0480-tools-1.js |
| openTools | 33270 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33336 | 2 | — | 0480-tools-1.js |
| PV | 33339 | 23 | — | 0480-tools-1.js |
| PHYS | 33364 | 144 | — | 0480-tools-1.js |
| sigDigits | 33509 | 8 | — | 0480-tools-1.js |
| sigRound | 33519 | 13 | — | 0480-tools-1.js |
| unitShow | 33533 | 1 | — | 0480-tools-1.js |
| supNum | 33534 | 1 | — | 0480-tools-1.js |
| unitDim | 33537 | 8 | — | 0480-tools-1.js |
| closedExpr | 33548 | 1 | — | 0480-tools-1.js |
| physValue | 33549 | 16 | — | 0480-tools-1.js |
| physParse | 33566 | 6 | — | 0480-tools-1.js |
| physSolve | 33573 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33615 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33812 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33813 | 1 | — | 0480-tools-1.js |
| prRng | 33816 | 5 | — | 0480-tools-1.js |
| prGcd | 33821 | 1 | — | 0480-tools-1.js |
| prQ | 33822 | 1 | — | 0480-tools-1.js |
| prQtext | 33823 | 1 | — | 0480-tools-1.js |
| prPoly | 33826 | 9 | — | 0480-tools-1.js |
| prMake | 33836 | 75 | — | 0480-tools-1.js |
| prSteps | 33912 | 1 | — | 0480-tools-1.js |
| prAsk | 33913 | 6 | — | 0480-tools-1.js |
| prAnswer | 33920 | 8 | — | 0480-tools-1.js |
| prParts | 33929 | 7 | — | 0480-tools-1.js |
| prJudge | 33937 | 23 | — | 0480-tools-1.js |
| prHint | 33961 | 11 | — | 0480-tools-1.js |
| prRedo | 33972 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33973 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33974 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33978 | 2 | — | 0480-tools-1.js |
| prIsIT | 33980 | 1 | — | 0480-tools-1.js |
| prSub | 33981 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33982 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33983 | 76 | — | 0480-tools-1.js |
| prAskIT | 34059 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34085 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34097 | 18 | — | 0480-tools-1.js |
| prHintIT | 34116 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34144 | 32 | — | 0480-tools-1.js |
| itGoName | 34292 | 6 | — | 0490-tools-2.js |
| itGo | 34298 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34303 | 23 | — | 0490-tools-2.js |
| openITIndex | 34326 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34340 | 13 | — | 0490-tools-2.js |
| prPrint | 34353 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34363 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34473 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34557 | 1 | — | 0490-tools-2.js |
| cardOf | 34566 | 1 | — | 0490-tools-2.js |
| levelName | 34567 | 1 | — | 0490-tools-2.js |
| openLearn | 34568 | 30 | — | 0490-tools-2.js |
| cardGraph | 34599 | 37 | — | 0490-tools-2.js |
| cardExample | 34640 | 18 | — | 0490-tools-2.js |
| cardSection | 34658 | 1 | — | 0490-tools-2.js |
| symLearned | 34675 | 1 | — | 0490-tools-2.js |
| symDictInto | 34676 | 25 | — | 0490-tools-2.js |
| symExample | 34705 | 7 | — | 0490-tools-2.js |
| symSlider | 34713 | 28 | — | 0490-tools-2.js |
| openSymCard | 34742 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34769 | 33 | — | 0490-tools-2.js |
| openCard | 34803 | 34 | — | 0490-tools-2.js |
| autoArgs | 34838 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34839 | 27 | — | 0490-tools-2.js |
| keyWhere | 34870 | 8 | — | 0490-tools-2.js |
| howShown | 34878 | 1 | — | 0490-tools-2.js |
| howGo | 34879 | 1 | — | 0490-tools-2.js |
| howRow | 34880 | 9 | — | 0490-tools-2.js |
| cardForLine | 34890 | 24 | — | 0490-tools-2.js |
| cardKeys | 34915 | 1 | — | 0490-tools-2.js |
| cardHow | 34920 | 7 | — | 0490-tools-2.js |
| lsE | 34928 | 1 | — | 0490-tools-2.js |
| lsS | 34929 | 1 | — | 0490-tools-2.js |
| ownText | 34931 | 1 | — | 0490-tools-2.js |
| lessonFill | 34942 | 10 | — | 0490-tools-2.js |
| prHow | 34954 | 1 | — | 0490-tools-2.js |
| unitSheet | 34957 | 10 | — | 0490-tools-2.js |
| newestLine | 34970 | 1 | — | 0490-tools-2.js |
| openToolId | 34971 | 1 | — | 0490-tools-2.js |
| open3dTry | 34972 | 7 | — | 0490-tools-2.js |
| needLine | 34979 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34980 | 36 | — | 0490-tools-2.js |
| openAppCard | 35016 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35035 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35040 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35048 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35060 | 8 | — | 0500-lists.js |
| openLists | 35068 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35092 | 2 | — | 0510-result-actions.js |
| copyActs | 35094 | 1 | — | 0510-result-actions.js |
| valueSheet | 35095 | 6 | — | 0510-result-actions.js |
| resultSheet | 35109 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35122 | 7 | — | 0510-result-actions.js |
| keepResult | 35136 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35310 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35518 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35560 | 1 | — | 0520-settings.js |
| updateChips | 35561 | 12 | — | 0520-settings.js |
| fitBar | 35581 | 6 | — | 0520-settings.js |
| fitEntry | 35606 | 26 | — | 0520-settings.js |
| fieldInSight | 35634 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35644 | 10 | — | 0520-settings.js |
| precisionOther | 35655 | 6 | — | 0520-settings.js |
| cycle | 35661 | 7 | — | 0520-settings.js |
| quickNow | 35672 | 1 | — | 0520-settings.js |
| quickSheet | 35673 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35695 | 6 | — | 0520-settings.js |
| saveSettings | 35706 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35724 | 5 | — | 0530-about.js |
| shareApp | 35730 | 6 | — | 0530-about.js |
| sendFeedback | 35738 | 9 | — | 0530-about.js |
| openAbout | 35747 | 51 | — | 0530-about.js |
| loadLicenses | 35799 | 10 | — | 0530-about.js |
| openLicenses | 35809 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35838 | 1 | — | 0540-pro.js |
| proPrompt | 35844 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35881 | 5 | — | 0540-pro.js |
| openTerms | 35889 | 1 | — | 0540-pro.js |
| cautionLine | 35895 | 4 | — | 0540-pro.js |
| joinSentences | 35900 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35905 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35917 | 1 | — | 0540-pro.js |
| PRO_LINE | 35919 | 24 | — | 0540-pro.js |
| PRO_INFO | 35944 | 32 | — | 0540-pro.js |
| proFeatures | 35980 | 7 | — | 0540-pro.js |
| proIco | 36010 | 6 | — | 0540-pro.js |
| freeFeatures | 36017 | 6 | — | 0540-pro.js |
| openPro | 36023 | 7 | — | 0540-pro.js |
| proStrip | 36034 | 18 | — | 0540-pro.js |
| fillPro | 36052 | 78 | — | 0540-pro.js |
| buyPro | 36130 | 4 | — | 0540-pro.js |
| restorePro | 36134 | 5 | — | 0540-pro.js |
| proChanged | 36140 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36156 | 30 | — | 0550-export.js |
| plainNumber | 36191 | 4 | — | 0550-export.js |
| clearHistImport | 36203 | 4 | histImport | 0550-export.js |
| importHistory | 36207 | 6 | histImport | 0550-export.js |
| csvContext | 36228 | 6 | — | 0550-export.js |
| readContext | 36234 | 13 | — | 0550-export.js |
| mapSnapshot | 36247 | 1 | — | 0550-export.js |
| fitFormOk | 36252 | 1 | — | 0550-export.js |
| histArith | 36253 | 1 | — | 0550-export.js |
| histValueOk | 36254 | 1 | — | 0550-export.js |
| saysExact | 36257 | 1 | — | 0550-export.js |
| keptValueOk | 36258 | 1 | — | 0550-export.js |
| histDec | 36266 | 1 | — | 0550-export.js |
| histKindCell | 36274 | 1 | — | 0550-export.js |
| histValueCell | 36282 | 1 | — | 0550-export.js |
| histSolFits | 36285 | 9 | — | 0550-export.js |
| histValueFits | 36297 | 21 | — | 0550-export.js |
| histToolFromFile | 36322 | 15 | — | 0550-export.js |
| exprForm | 36341 | 1 | — | 0550-export.js |
| histKeyExpr | 36342 | 1 | — | 0550-export.js |
| histFromComma | 36344 | 7 | — | 0550-export.js |
| histFromFile | 36355 | 6 | — | 0550-export.js |
| histExprFromFile | 36364 | 4 | — | 0550-export.js |
| histMinute | 36370 | 1 | — | 0550-export.js |
| histFileSame | 36383 | 23 | — | 0550-export.js |
| histAnswerKey | 36409 | 6 | — | 0550-export.js |
| histSameLine | 36418 | 2 | — | 0550-export.js |
| renumberRead | 36424 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36439 | 6 | — | 0550-export.js |
| parseHistoryFile | 36446 | 94 | — | 0550-export.js |
| histCsvKey | 36565 | 1 | — | 0550-export.js |
| readHistoryFile | 36574 | 85 | histPinned | 0550-export.js |
| historyFileText | 36663 | 1 | — | 0550-export.js |
| exportHistory | 36666 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36697 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36702 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36710 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36720 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36726 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36735 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36753 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36783 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36806 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36813 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36850 | 7 | — | 0570-back-pause.js |
| resetKeys | 36861 | 5 | — | 0570-back-pause.js |
| resetSheet | 36866 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36891 | 12 | — | 0570-back-pause.js |
| undoReady | 36905 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36909 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36911 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36914 | 7 | — | 0570-back-pause.js |
| resetAll | 36921 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36951 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36960 | 23 | — | 0570-back-pause.js |
| defsOf | 36983 | 1 | — | 0570-back-pause.js |
| namesGone | 36985 | 10 | — | 0570-back-pause.js |
| putBackLater | 36998 | 7 | — | 0570-back-pause.js |
| lostSheet | 37007 | 10 | — | 0570-back-pause.js |
| resetUndo | 37017 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37078 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37087 | 4 | — | 0570-back-pause.js |
| plainObj | 37091 | 1 | — | 0570-back-pause.js |
| keptInner | 37093 | 1 | — | 0570-back-pause.js |
| nameOk | 37095 | 1 | — | 0570-back-pause.js |
| textOk | 37096 | 1 | — | 0570-back-pause.js |
| defVarOk | 37097 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37098 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37101 | 2 | — | 0570-back-pause.js |
| backupValue | 37104 | 57 | — | 0570-back-pause.js |
| backupCheck | 37164 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37213 | 4 | — | 0570-back-pause.js |
| utf8Size | 37238 | 10 | — | 0570-back-pause.js |
| megabytes | 37248 | 1 | — | 0570-back-pause.js |
| groupedInt | 37249 | 1 | — | 0570-back-pause.js |
| backupOver | 37251 | 35 | — | 0570-back-pause.js |
| backupData | 37287 | 24 | — | 0570-back-pause.js |
| backupExport | 37311 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37348 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37362 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37380 | 13 | — | 0570-back-pause.js |
| backupArrived | 37394 | 7 | — | 0570-back-pause.js |
| backupSheet | 37402 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37432 | 1 | — | 0570-back-pause.js |
| defineEach | 37434 | 13 | — | 0570-back-pause.js |
| backupApply | 37447 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37498 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37499 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37532 | 3 | — | 0580-boot.js |
| activeSkin | 37535 | 1 | — | 0580-boot.js |
| skinFace | 37537 | 6 | — | 0580-boot.js |
| openSettingAt | 37544 | 8 | — | 0580-boot.js |
| openThemes | 37553 | 5 | — | 0580-boot.js |
| closeSkinTip | 37563 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37564 | 21 | skinTip | 0580-boot.js |
| tellBars | 37588 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37598 | 7 | — | 0580-boot.js |
| addKeyHint | 37606 | 4 | — | 0580-boot.js |
| syncKeyHints | 37610 | 6 | — | 0580-boot.js |
| fitKeyHints | 37618 | 13 | — | 0580-boot.js |
| applyTheme | 37632 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37663 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37688 | 19 | — | 0580-boot.js |
| chooseLanguage | 37710 | 5 | — | 0580-boot.js |
| langAutoLabel | 37716 | 5 | — | 0580-boot.js |
| langAutoNote | 37721 | 1 | — | 0580-boot.js |
| setLanguage | 37722 | 25 | — | 0580-boot.js |
| boot | 37771 | 29 | — | 0580-boot.js |
| startupMark | 37805 | 8 | — | 0580-boot.js |
| startEngine | 37813 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
