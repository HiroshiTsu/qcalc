# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,326、ページの関数の一番上の関数 1,730、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24222 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32239 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31266 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25638 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5495 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23966 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32995 | 230 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27080 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29081 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14324 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35765 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17674 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26293 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23051 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9374 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34069 | 189 | tools | 0480-tools-1.js |
| build3d | 20359 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22044 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21129 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17897 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22843 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11792 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30866 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27449 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17153 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33808 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17417 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18461 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4934 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15027 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11961 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29315 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11116 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27630 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8490 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27743 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31139 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13066 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37953 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5426 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5426 | 3 | 2 | commit, commitWork |
| skinTip | 38018 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5426 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12450 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13066 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36656 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 920 | 44 | 1 | applyNumFmt |
| commaMode | 920 | 33 | 1 | applyNumFmt |
| engineReady | 3516 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1197 | 6 | 1 | proChanged |
| keysFolded | 2356 | 6 | 1 | foldKeys |
| rpnKeys | 2267 | 5 | 1 | buildKeypad |
| dualKeys | 2312 | 5 | 1 | applyDualKeys |
| histTouching | 1835 | 4 | 1 | histTouchEnd |
| digitsSeen | 28507 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 36170 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1820 | 2 | 1 | showPreview |
| progEl | 2484 | 2 | 1 | progBand |
| rpnEl | 2684 | 2 | 1 | rpnPaint |
| previewTimer | 3516 | 2 | 1 | exprChanged |
| busyTimer | 5426 | 2 | 1 | commitWork |
| flashTimer | 5788 | 2 | 1 | flashRecorded |
| iRad | 15433 | 2 | 1 | computeCurveSolid |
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
| inputNotes | 3721 | 70 | — | 0090-elements-2.js |
| withNotes | 3793 | 10 | — | 0090-elements-2.js |
| previewFor | 3805 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3830 | 9 | — | 0090-elements-2.js |
| previewRefs | 3842 | 9 | — | 0090-elements-2.js |
| runPreview | 3851 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3888 | 16 | — | 0090-elements-2.js |
| resultOf | 3906 | 1 | — | 0090-elements-2.js |
| shownText | 3907 | 6 | — | 0090-elements-2.js |
| displayResult | 3913 | 6 | — | 0090-elements-2.js |
| copyResultText | 3921 | 5 | — | 0090-elements-2.js |
| latexOf | 3929 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3963 | 20 | — | 0090-elements-2.js |
| ungroupText | 3985 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3991 | 4 | — | 0090-elements-2.js |
| resultText | 3995 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4006 | 40 | — | 0090-elements-2.js |
| supText | 4059 | 1 | — | 0090-elements-2.js |
| topApprox | 4061 | 13 | — | 0090-elements-2.js |
| resultLines | 4075 | 7 | — | 0090-elements-2.js |
| hasUnits | 4083 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4089 | 7 | — | 0090-elements-2.js |
| numberNodes | 4099 | 41 | — | 0090-elements-2.js |
| plainInto | 4141 | 14 | — | 0090-elements-2.js |
| groupText | 4161 | 14 | — | 0090-elements-2.js |
| mathWords | 4179 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4243 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4274 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4311 | 7 | — | 0090-elements-2.js |
| showResult | 4318 | 20 | — | 0090-elements-2.js |
| showReply | 4338 | 1 | — | 0090-elements-2.js |
| fitLines | 4341 | 33 | — | 0090-elements-2.js |
| isMathWord | 4377 | 1 | — | 0090-elements-2.js |
| mathResult | 4380 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4591 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4592 | 6 | — | 0090-elements-2.js |
| argName | 4678 | 8 | — | 0090-elements-2.js |
| argNames | 4686 | 1 | — | 0090-elements-2.js |
| kindText | 4687 | 7 | — | 0090-elements-2.js |
| localMessage | 4696 | 16 | — | 0090-elements-2.js |
| sayable | 4720 | 1 | — | 0090-elements-2.js |
| POLE | 4721 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4722 | 1 | — | 0090-elements-2.js |
| typedCall | 4724 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4728 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4739 | 1 | — | 0100-giac-1.js |
| casKind | 4743 | 4 | — | 0100-giac-1.js |
| lateReply | 4747 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4749 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4762 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4763 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4773 | 7 | — | 0100-giac-1.js |
| casHint | 4781 | 13 | — | 0100-giac-1.js |
| casLoad | 4797 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4801 | 9 | — | 0100-giac-1.js |
| casFailText | 4812 | 1 | — | 0100-giac-1.js |
| casPlain | 4819 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4820 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4825 | 6 | — | 0100-giac-1.js |
| casChecks | 4834 | 1 | — | 0100-giac-1.js |
| casSame | 4835 | 1 | — | 0100-giac-1.js |
| casClose | 4835 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4836 | 1 | — | 0100-giac-1.js |
| casCheck | 4836 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4843 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4873 | 21 | — | 0100-giac-1.js |
| casAngled | 4899 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4905 | 16 | — | 0100-giac-1.js |
| casSigned | 4924 | 9 | — | 0100-giac-1.js |
| casTry | 4934 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5082 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5105 | 64 | — | 0100-giac-1.js |
| whyNone | 5170 | 6 | — | 0100-giac-1.js |
| topArgs | 5177 | 10 | — | 0100-giac-1.js |
| orderNote | 5189 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5192 | 1 | — | 0100-giac-1.js |
| engineForm | 5193 | 1 | — | 0100-giac-1.js |
| exactAgain | 5204 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5215 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5253 | 15 | — | 0100-giac-1.js |
| quantityName | 5268 | 1 | — | 0100-giac-1.js |
| dimText | 5270 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5282 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5287 | 25 | — | 0100-giac-1.js |
| showPreview | 5320 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5332 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5333 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5334 | 36 | — | 0100-giac-1.js |
| inchHint | 5373 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5384 | 1 | — | 0100-giac-1.js |
| symbolNote | 5387 | 21 | — | 0100-giac-1.js |
| inchNote | 5408 | 10 | — | 0100-giac-1.js |
| cutMessage | 5419 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5440 | 1 | — | 0100-giac-1.js |
| fieldStep | 5441 | 1 | — | 0100-giac-1.js |
| later | 5442 | 1 | — | 0100-giac-1.js |
| waits | 5443 | 1 | — | 0100-giac-1.js |
| commit | 5463 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5482 | 7 | — | 0100-giac-1.js |
| exactCame | 5492 | 3 | — | 0100-giac-1.js |
| commitWork | 5495 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5780 | 1 | — | 0100-giac-1.js |
| keptStale | 5781 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5785 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5789 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5799 | 12 | — | 0100-giac-1.js |
| keepLine | 5811 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5852 | 20 | — | 0100-giac-1.js |
| releaseKept | 5874 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5906 | 1 | — | 0100-giac-1.js |
| keptCut | 5913 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5964 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5989 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6017 | 16 | — | 0100-giac-1.js |
| definitionMade | 6033 | 26 | — | 0100-giac-1.js |
| setInput | 6059 | 12 | — | 0100-giac-1.js |
| hasAns | 6077 | 1 | — | 0110-giac-2.js |
| ansResolved | 6078 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6099 | 7 | — | 0110-giac-2.js |
| announce | 6131 | 7 | — | 0110-giac-2.js |
| formBoxes | 6164 | 1 | — | 0110-giac-2.js |
| cfRow | 6166 | 1 | — | 0110-giac-2.js |
| cfCol | 6167 | 1 | — | 0110-giac-2.js |
| cfOp | 6168 | 1 | — | 0110-giac-2.js |
| cfBig | 6169 | 1 | — | 0110-giac-2.js |
| cfT | 6170 | 1 | — | 0110-giac-2.js |
| cfLbl | 6171 | 1 | — | 0110-giac-2.js |
| textWidth | 6271 | 1 | — | 0110-giac-2.js |
| cfTeX | 6273 | 1 | — | 0110-giac-2.js |
| renderTeX | 6274 | 4 | — | 0110-giac-2.js |
| scanBox | 6282 | 11 | — | 0110-giac-2.js |
| boxText | 6294 | 5 | — | 0110-giac-2.js |
| asUnknown | 6302 | 5 | — | 0110-giac-2.js |
| formUnknown | 6310 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6312 | 9 | — | 0110-giac-2.js |
| formVar | 6322 | 5 | — | 0110-giac-2.js |
| formValue | 6327 | 10 | — | 0110-giac-2.js |
| eqNames | 6338 | 4 | — | 0110-giac-2.js |
| countEq | 6342 | 1 | — | 0110-giac-2.js |
| formProblems | 6344 | 36 | — | 0110-giac-2.js |
| formMissing | 6381 | 9 | — | 0110-giac-2.js |
| openForm | 6391 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6514 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6576 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6600 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6650 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6654 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6689 | 7 | — | 0110-giac-2.js |
| showCellPos | 6696 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6701 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6730 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6740 | 1 | — | 0110-giac-2.js |
| buildEquations | 6741 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6775 | 2 | — | 0110-giac-2.js |
| removeEquation | 6777 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6788 | 6 | — | 0110-giac-2.js |
| eqSide | 6795 | 5 | — | 0110-giac-2.js |
| solveExpr | 6800 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6814 | 4 | — | 0110-giac-2.js |
| closeForm | 6818 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6830 | 4 | — | 0110-giac-2.js |
| focusBox | 6837 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6846 | 11 | — | 0110-giac-2.js |
| formEnter | 6860 | 17 | — | 0110-giac-2.js |
| formChanged | 6877 | 68 | — | 0110-giac-2.js |
| revealResult | 6949 | 14 | — | 0110-giac-2.js |
| formInsert | 6964 | 17 | — | 0110-giac-2.js |
| formCalculate | 6981 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7014 | 8 | — | 0110-giac-2.js |
| formRestore | 7022 | 8 | — | 0110-giac-2.js |
| formRemember | 7031 | 19 | — | 0110-giac-2.js |
| keepDraft | 7053 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7058 | 5 | — | 0110-giac-2.js |
| formStep | 7064 | 14 | — | 0110-giac-2.js |
| formClear | 7078 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7089 | 23 | — | 0110-giac-2.js |
| matrixCells | 7113 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7123 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7136 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7153 | 11 | — | 0110-giac-2.js |
| pasteValue | 7166 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7174 | 10 | — | 0110-giac-2.js |
| pastedValues | 7185 | 12 | — | 0110-giac-2.js |
| pasteText | 7199 | 6 | — | 0110-giac-2.js |
| clipApi | 7208 | 1 | — | 0110-giac-2.js |
| clipShow | 7211 | 4 | — | 0110-giac-2.js |
| clipLook | 7215 | 8 | — | 0110-giac-2.js |
| clipPaste | 7223 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7236 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7303 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7312 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7341 | 27 | — | 0110-giac-2.js |
| parseBlock | 7368 | 17 | — | 0110-giac-2.js |
| formPaste | 7385 | 42 | — | 0110-giac-2.js |
| splitTop | 7429 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7440 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7483 | 9 | — | 0110-giac-2.js |
| hasX | 7498 | 1 | — | 0110-giac-2.js |
| r6 | 7499 | 1 | — | 0110-giac-2.js |
| eqVars | 7500 | 4 | — | 0110-giac-2.js |
| formGraphable | 7504 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7524 | 12 | — | 0110-giac-2.js |
| around | 7536 | 1 | — | 0110-giac-2.js |
| pairText | 7537 | 1 | — | 0110-giac-2.js |
| formGraph | 7538 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7622 | 11 | — | 0120-giac-3.js |
| plotSystem | 7634 | 15 | — | 0120-giac-3.js |
| matrixRows | 7660 | 15 | — | 0120-giac-3.js |
| graphRoute | 7675 | 39 | — | 0120-giac-3.js |
| graphOf | 7714 | 23 | — | 0120-giac-3.js |
| graphLabel | 7738 | 2 | — | 0120-giac-3.js |
| plottable | 7745 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7754 | 1 | — | 0120-giac-3.js |
| beforeClose | 7756 | 4 | — | 0120-giac-3.js |
| selectBox | 7762 | 17 | — | 0120-giac-3.js |
| firstPart | 7781 | 1 | — | 0120-giac-3.js |
| referenceParts | 7795 | 1 | — | 0120-giac-3.js |
| referenceText | 7796 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7797 | 1 | — | 0120-giac-3.js |
| lineRefs | 7799 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7800 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7827 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7848 | 22 | — | 0120-giac-3.js |
| putAns | 7874 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7885 | 1 | — | 0120-giac-3.js |
| isOwnName | 7896 | 1 | — | 0120-giac-3.js |
| ansApart | 7897 | 1 | — | 0120-giac-3.js |
| ansFixed | 7898 | 12 | — | 0120-giac-3.js |
| ansNot | 7910 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7924 | 1 | — | 0120-giac-3.js |
| hasConstant | 7957 | 4 | — | 0120-giac-3.js |
| rowValue | 7962 | 9 | — | 0120-giac-3.js |
| insertText | 7974 | 1 | — | 0120-giac-3.js |
| wrapValue | 7975 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7978 | 7 | — | 0120-giac-3.js |
| roundHowText | 7986 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7992 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7998 | 1 | — | 0120-giac-3.js |
| sureZeros | 8003 | 5 | — | 0120-giac-3.js |
| farFrom | 8009 | 8 | — | 0120-giac-3.js |
| halfUlp | 8018 | 1 | — | 0120-giac-3.js |
| keptValue | 8026 | 9 | — | 0120-giac-3.js |
| applyUnc | 8037 | 1 | — | 0120-giac-3.js |
| settlePM | 8042 | 1 | — | 0120-giac-3.js |
| settleUnc | 8047 | 23 | — | 0120-giac-3.js |
| pmRight | 8087 | 1 | — | 0120-giac-3.js |
| lossKind | 8088 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8103 | 1 | — | 0120-giac-3.js |
| lossFound | 8107 | 18 | — | 0120-giac-3.js |
| settleLoss | 8127 | 35 | — | 0120-giac-3.js |
| lossPreview | 8164 | 6 | — | 0120-giac-3.js |
| decParts | 8172 | 1 | — | 0120-giac-3.js |
| sigDigits | 8174 | 1 | — | 0120-giac-3.js |
| roundSig | 8176 | 1 | — | 0120-giac-3.js |
| decAgree | 8178 | 1 | — | 0120-giac-3.js |
| curPrecision | 8180 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8184 | 1 | — | 0120-giac-3.js |
| ansBack | 8200 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8218 | 1 | — | 0120-giac-3.js |
| bigGet | 8224 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8227 | 1 | — | 0120-giac-3.js |
| bigTried | 8228 | 1 | — | 0120-giac-3.js |
| hpGet | 8229 | 1 | — | 0120-giac-3.js |
| selUnc | 8233 | 5 | — | 0120-giac-3.js |
| lineUsable | 8239 | 1 | — | 0120-giac-3.js |
| refApprox | 8241 | 7 | — | 0120-giac-3.js |
| refineRefs | 8252 | 36 | — | 0120-giac-3.js |
| askExact | 8294 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8302 | 10 | — | 0120-giac-3.js |
| knowSure | 8314 | 26 | — | 0120-giac-3.js |
| sureRefs | 8341 | 6 | — | 0120-giac-3.js |
| lineAgain | 8352 | 1 | — | 0120-giac-3.js |
| ungrouped | 8353 | 1 | — | 0120-giac-3.js |
| bigExact | 8354 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8395 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8407 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8413 | 4 | — | 0120-giac-3.js |
| insertResult | 8418 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8457 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8466 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8468 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8474 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8475 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8483 | 1 | — | 0120-giac-3.js |
| renderHistory | 8491 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8530 | 4 | — | 0120-giac-3.js |
| drawOlder | 8534 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8549 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8553 | 12 | — | 0120-giac-3.js |
| historyItem | 8566 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8629 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8655 | 16 | — | 0120-giac-3.js |
| oneItems | 8678 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8679 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8680 | 11 | — | 0120-giac-3.js |
| oneLines | 8691 | 14 | — | 0120-giac-3.js |
| edgeFade | 8707 | 6 | — | 0120-giac-3.js |
| fadeSel | 8717 | 1 | — | 0120-giac-3.js |
| fadesIn | 8718 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8731 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8743 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8774 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8826 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8827 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8835 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8870 | 1 | — | 0120-giac-3.js |
| historyMenu | 8871 | 93 | — | 0120-giac-3.js |
| functionOfX | 8967 | 8 | — | 0120-giac-3.js |
| outerParens | 8976 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8995 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9054 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9064 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9074 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9087 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9092 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9104 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9106 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9119 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9122 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9142 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9148 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9149 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9156 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9186 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9187 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9191 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9209 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9327 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9374 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9565 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9627 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9662 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9683 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10797 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10811 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10814 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10820 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10821 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10838 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10842 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10843 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10855 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10865 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10927 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10967 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11100 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11142 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11149 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11150 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11162 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11163 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11164 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11165 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11171 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11197 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11208 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11222 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11290 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11332 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11341 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11350 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11359 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11369 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11385 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11393 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11399 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11415 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11420 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11432 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11433 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11435 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11438 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11444 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11457 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11458 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11460 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11467 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11485 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11496 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11501 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11515 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11531 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11538 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11546 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11547 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11596 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11598 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11642 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11660 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11668 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11689 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11690 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11703 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11719 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11753 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11767 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11774 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11775 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11787 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11792 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11953 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11963 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11981 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11990 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12011 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12017 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12038 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12044 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12054 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12069 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12101 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12106 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12145 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12175 | 4 | — | 0150-a-line-of-the.js |
| layers | 12179 | 17 | — | 0150-a-line-of-the.js |
| panel | 12198 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12243 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12318 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12326 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12343 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12394 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12424 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12451 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12456 | 14 | — | 0160-examples.js |
| runStarter | 12470 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12480 | 1 | — | 0160-examples.js |
| useExample | 12622 | 4 | — | 0160-examples.js |
| openExamples | 12626 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12662 | 8 | — | 0170-catalogs.js |
| readCatalog | 12670 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12708 | 7 | — | 0170-catalogs.js |
| catName | 12752 | 1 | — | 0170-catalogs.js |
| openCatalog | 12905 | 68 | — | 0170-catalogs.js |
| localName | 12978 | 8 | — | 0170-catalogs.js |
| catalogRow | 12986 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13026 | 6 | — | 0170-catalogs.js |
| argSep | 13034 | 1 | — | 0170-catalogs.js |
| syntaxText | 13035 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13046 | 4 | — | 0170-catalogs.js |
| useItem | 13050 | 5 | — | 0170-catalogs.js |
| unitText | 13092 | 5 | — | 0170-catalogs.js |
| loadSugData | 13097 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13104 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13132 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13148 | 15 | — | 0170-catalogs.js |
| unitsIn | 13165 | 14 | — | 0170-catalogs.js |
| unitNote | 13179 | 1 | — | 0170-catalogs.js |
| conversionChips | 13218 | 13 | — | 0170-catalogs.js |
| nameChips | 13233 | 40 | — | 0170-catalogs.js |
| unitCategory | 13274 | 4 | — | 0170-catalogs.js |
| showSuggest | 13278 | 11 | — | 0170-catalogs.js |
| applySuggest | 13290 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13317 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13359 | 62 | — | 0170-catalogs.js |
| argContext | 13427 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13445 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13482 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13514 | 1 | — | 0180-plot.js |
| topParts | 13516 | 12 | — | 0180-plot.js |
| topEquals | 13529 | 9 | — | 0180-plot.js |
| polarText | 13539 | 1 | — | 0180-plot.js |
| lineItems | 13541 | 28 | — | 0180-plot.js |
| equal2dKey | 13573 | 1 | — | 0180-plot.js |
| equal2dFor | 13574 | 9 | — | 0180-plot.js |
| plotItems | 13583 | 7 | — | 0180-plot.js |
| itemDefines | 13593 | 1 | — | 0180-plot.js |
| boxKind | 13608 | 1 | — | 0180-plot.js |
| tRange | 13610 | 1 | — | 0180-plot.js |
| sampleCurve | 13612 | 28 | — | 0180-plot.js |
| marchCells | 13642 | 48 | — | 0180-plot.js |
| gridAxis | 13690 | 1 | — | 0180-plot.js |
| computeImplicit | 13692 | 50 | — | 0180-plot.js |
| implicitWindow | 13743 | 8 | — | 0180-plot.js |
| shownExpr | 13754 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13766 | 1 | — | 0190-sliders.js |
| fkLetters | 13769 | 4 | — | 0190-sliders.js |
| sliderLetters | 13773 | 10 | — | 0190-sliders.js |
| withSliders | 13784 | 4 | — | 0190-sliders.js |
| sliderOf | 13791 | 9 | — | 0190-sliders.js |
| sliderSet | 13800 | 5 | — | 0190-sliders.js |
| sliderValues | 13805 | 5 | — | 0190-sliders.js |
| sliderShown | 13810 | 1 | — | 0190-sliders.js |
| sliderBox | 13813 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13941 | 22 | — | 0190-sliders.js |
| sliderGif | 13965 | 39 | — | 0190-sliders.js |
| frameWithBand | 14005 | 12 | — | 0190-sliders.js |
| closedCurve | 14019 | 6 | — | 0190-sliders.js |
| selfCrossings | 14031 | 35 | — | 0190-sliders.js |
| crossesItself | 14066 | 40 | — | 0190-sliders.js |
| polarCover | 14115 | 42 | — | 0190-sliders.js |
| overlapShare | 14157 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14197 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14228 | 1 | — | 0190-sliders.js |
| curveValue | 14229 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14250 | 23 | — | 0190-sliders.js |
| computeCurves | 14273 | 12 | — | 0190-sliders.js |
| curvesBox | 14286 | 8 | — | 0190-sliders.js |
| drawCurves | 14294 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14314 | 10 | — | 0190-sliders.js |
| openPlot | 14324 | 212 | — | 0190-sliders.js |
| openPlotWith | 14544 | 30 | — | 0190-sliders.js |
| askEngine | 14579 | 4 | — | 0190-sliders.js |
| askNumber | 14588 | 4 | — | 0190-sliders.js |
| askText | 14594 | 1 | — | 0190-sliders.js |
| withoutC | 14598 | 8 | — | 0190-sliders.js |
| applyPending | 14607 | 45 | — | 0190-sliders.js |
| compute | 14652 | 98 | — | 0190-sliders.js |
| autoView | 14750 | 50 | — | 0190-sliders.js |
| ctlRoom | 14801 | 4 | — | 0190-sliders.js |
| withoutRoom | 14806 | 5 | — | 0190-sliders.js |
| gifRoom | 14812 | 5 | — | 0190-sliders.js |
| niceStep | 14817 | 6 | — | 0190-sliders.js |
| fmt | 14824 | 7 | — | 0190-sliders.js |
| gridValues | 14833 | 8 | — | 0190-sliders.js |
| viewOk | 14842 | 4 | — | 0190-sliders.js |
| draw | 14846 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14957 | 27 | — | 0190-sliders.js |
| shortValue | 14986 | 10 | — | 0190-sliders.js |
| zoom | 14996 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15027 | 134 | — | 0190-sliders.js |
| showPoint | 15161 | 22 | — | 0190-sliders.js |
| setItems | 15184 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15216 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15264 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15265 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15270 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15286 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15290 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15291 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15306 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15335 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15345 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15370 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15431 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15443 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15454 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15465 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15475 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15501 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15519 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15543 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15555 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15577 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15597 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15620 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15630 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15644 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15670 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15672 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15678 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15693 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15703 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15723 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15746 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15752 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15759 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15781 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15812 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15818 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15828 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15860 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15880 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15882 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15892 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15910 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15919 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15935 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15947 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15960 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15962 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15967 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15973 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15974 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15976 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15977 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15984 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 15994 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16002 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16054 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16059 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16067 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16082 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16114 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16182 | 62 | — | 0230-area.js |
| syncAreaBox | 16245 | 8 | — | 0230-area.js |
| setAreaOpen | 16255 | 11 | — | 0230-area.js |
| revToggled | 16268 | 11 | — | 0230-area.js |
| revFailed | 16287 | 6 | — | 0230-area.js |
| revLit | 16293 | 1 | — | 0230-area.js |
| revTo3d | 16294 | 25 | — | 0230-area.js |
| revHint | 16321 | 13 | — | 0230-area.js |
| revReady | 16336 | 7 | — | 0230-area.js |
| buildShapes | 16347 | 27 | — | 0230-area.js |
| buildShapes2d | 16374 | 1 | — | 0230-area.js |
| drawShape2d | 16377 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16389 | 23 | — | 0230-area.js |
| areaG | 16412 | 1 | — | 0230-area.js |
| areaTyped | 16416 | 1 | — | 0230-area.js |
| areaPairChanged | 16417 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16489 | 16 | — | 0230-area.js |
| findCrossings | 16509 | 44 | — | 0230-area.js |
| crossingsOver | 16556 | 12 | — | 0230-area.js |
| niceNumber | 16570 | 14 | — | 0230-area.js |
| short | 16584 | 1 | — | 0230-area.js |
| splitRoots | 16586 | 8 | — | 0230-area.js |
| computeArea | 16597 | 11 | — | 0230-area.js |
| areaNotDrawn | 16609 | 10 | — | 0230-area.js |
| areaKey | 16620 | 4 | — | 0230-area.js |
| showAreaMode | 16624 | 7 | — | 0230-area.js |
| setAreaMode | 16631 | 11 | — | 0230-area.js |
| revealArea | 16643 | 9 | — | 0230-area.js |
| computeAreaOnly | 16653 | 95 | — | 0230-area.js |
| seriesY | 16750 | 11 | — | 0230-area.js |
| drawArea | 16761 | 88 | — | 0230-area.js |
| fmtK | 16850 | 5 | — | 0230-area.js |
| revState | 16856 | 4 | — | 0230-area.js |
| revUndoable | 16860 | 12 | — | 0230-area.js |
| revRestore | 16872 | 7 | — | 0230-area.js |
| revOpen | 16880 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16899 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16900 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16902 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16907 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16919 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16922 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16935 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16950 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16999 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17006 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17013 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17024 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17047 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17068 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17082 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17092 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17096 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17151 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17153 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17299 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17326 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17417 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17563 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17595 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17608 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17624 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17625 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17627 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17639 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17652 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17659 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17663 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17674 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17880 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17897 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18063 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18081 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18084 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18108 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18128 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18135 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18160 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18173 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18239 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18352 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18387 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18400 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18430 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18452 | 1 | — | 0260-volume.js |
| shapeTo3d | 18454 | 7 | — | 0260-volume.js |
| buildVolume3d | 18461 | 143 | — | 0260-volume.js |
| volumeAuto | 18606 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18618 | 6 | — | 0260-volume.js |
| drawSphere | 18626 | 26 | — | 0260-volume.js |
| clearVolume | 18653 | 8 | — | 0260-volume.js |
| setVolumeShade | 18663 | 15 | — | 0260-volume.js |
| solidNow | 18686 | 7 | — | 0260-volume.js |
| showSolidValues | 18693 | 17 | — | 0260-volume.js |
| solidRefresh | 18711 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18716 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18723 | 30 | — | 0260-volume.js |
| volumeSetup | 18754 | 10 | — | 0260-volume.js |
| realRegion | 18774 | 10 | — | 0260-volume.js |
| findRealRegion | 18784 | 58 | — | 0260-volume.js |
| signChanges | 18843 | 9 | — | 0260-volume.js |
| polar | 18852 | 1 | — | 0260-volume.js |
| regionExpr | 18855 | 6 | — | 0260-volume.js |
| regionNumeric | 18863 | 10 | — | 0260-volume.js |
| regionDigits | 18874 | 1 | — | 0260-volume.js |
| regionExact | 18880 | 1 | — | 0260-volume.js |
| regionIntegral | 18883 | 8 | — | 0260-volume.js |
| aboutValue | 18892 | 1 | — | 0260-volume.js |
| computeVolume | 18895 | 32 | — | 0260-volume.js |
| encOffer | 18930 | 9 | — | 0260-volume.js |
| computeSurface | 18941 | 71 | — | 0260-volume.js |
| encD | 19035 | 1 | — | 0260-volume.js |
| encGrid | 19037 | 5 | — | 0260-volume.js |
| encParts | 19043 | 22 | — | 0260-volume.js |
| encEdge | 19067 | 14 | — | 0260-volume.js |
| nearSimples | 19082 | 12 | — | 0260-volume.js |
| nearSimple | 19094 | 1 | — | 0260-volume.js |
| shiftSq | 19096 | 1 | — | 0260-volume.js |
| encValues | 19098 | 1 | — | 0260-volume.js |
| encRound | 19100 | 39 | — | 0260-volume.js |
| encRect | 19141 | 33 | — | 0260-volume.js |
| encSum | 19176 | 28 | — | 0260-volume.js |
| encNumeric | 19206 | 6 | — | 0260-volume.js |
| encText | 19213 | 12 | — | 0260-volume.js |
| encExpr | 19227 | 13 | — | 0260-volume.js |
| encIntegral | 19242 | 20 | — | 0260-volume.js |
| encRegion | 19265 | 34 | — | 0260-volume.js |
| computeEnclosed | 19300 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19390 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19391 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19404 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19416 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19437 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19439 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19539 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19612 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19629 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19629 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19631 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19639 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19654 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19662 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19668 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19703 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19713 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19725 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19809 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19815 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19824 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19903 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19905 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19914 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19939 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19970 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20036 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20056 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20069 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20080 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20081 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20087 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20145 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20146 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20146 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20147 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20148 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20149 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20187 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20201 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20202 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20208 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20232 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20241 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20276 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20283 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20286 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20293 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20311 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20318 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20346 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20353 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20358 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20359 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20547 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20560 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20610 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20618 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20634 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20668 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20686 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20687 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20694 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20700 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20712 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20717 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20732 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20751 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20772 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20822 | 10 | — | 0290-3d-plot-1.js |
| labText | 20833 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20836 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20837 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20848 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20863 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20868 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20887 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20902 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20931 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20933 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20935 | 1 | — | 0290-3d-plot-1.js |
| digits | 20937 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20947 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20951 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20958 | 29 | — | 0290-3d-plot-1.js |
| digText | 20988 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20997 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20999 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21001 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21005 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21017 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21097 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21106 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21122 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21129 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21302 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21329 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21358 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21379 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21391 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21404 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21417 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21475 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21478 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21507 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21585 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21616 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21657 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21702 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21709 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21715 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21724 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21729 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21735 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21736 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21737 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21741 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21742 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21743 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21751 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21803 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21827 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21884 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21914 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21947 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21971 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21978 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22037 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22044 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22255 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22274 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22317 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22320 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22321 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22323 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22327 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22333 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22448 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22497 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22517 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22652 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22665 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22722 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22843 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23008 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23051 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23252 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23273 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23275 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23286 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23305 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23336 | 1 | — | 0310-3d-plot-3.js |
| pp | 23338 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23341 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23348 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23358 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23365 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23403 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23443 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23451 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23458 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23488 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23490 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23497 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23514 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23528 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23603 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23718 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23788 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23817 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23870 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23895 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23954 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23966 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24218 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24222 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25009 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25022 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25043 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25074 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25294 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25295 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25297 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25306 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25307 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25309 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25312 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25313 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25319 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25330 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25331 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25344 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25377 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25391 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25411 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25434 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25458 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25478 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25495 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25500 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25506 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25520 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25521 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25538 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25564 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25575 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25599 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25612 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25638 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26178 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26184 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26186 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26205 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26263 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26267 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26273 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26281 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26293 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26495 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26557 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26560 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26563 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26564 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26565 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26591 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26598 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26610 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26619 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26639 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26662 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26668 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26672 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26691 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26729 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26773 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26807 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26809 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26810 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26816 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26818 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26830 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26843 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26855 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26866 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26885 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26898 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26920 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26927 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26939 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26944 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26989 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27017 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27032 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27080 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27300 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27325 | 14 | — | 0380-user-definitions.js |
| noteNames | 27340 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27359 | 8 | — | 0380-user-definitions.js |
| noArgument | 27368 | 1 | — | 0380-user-definitions.js |
| savedForm | 27370 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27375 | 30 | — | 0380-user-definitions.js |
| renameDef | 27409 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27420 | 5 | — | 0380-user-definitions.js |
| defsNow | 27426 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27432 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27448 | 1 | — | 0380-user-definitions.js |
| openDefs | 27449 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27604 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27612 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27631 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27659 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27669 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27670 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27679 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27690 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27700 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27744 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27765 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27777 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27790 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27803 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27804 | 28 | — | 0400-history-search-selection.js |
| selKey | 27837 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27838 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27862 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27887 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27895 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27924 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27932 | 12 | — | 0400-history-search-selection.js |
| selMore | 27944 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28017 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28022 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28034 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28035 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28051 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28060 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28090 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28104 | 7 | — | 0410-memory-keys.js |
| showMemory | 28111 | 10 | — | 0410-memory-keys.js |
| memOp | 28127 | 18 | memory | 0410-memory-keys.js |
| memRecall | 28145 | 3 | — | 0410-memory-keys.js |
| memAdd | 28150 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28219 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28236 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28241 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28258 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28268 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28274 | 5 | — | 0420-what-is-new.js |
| closeNews | 28281 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28282 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28338 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28361 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28362 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28365 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28376 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28378 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28407 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28417 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28422 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28431 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28481 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28483 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28499 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28508 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28517 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28535 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28557 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28575 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28584 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28601 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28604 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28610 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28619 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28629 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28640 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28665 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28669 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28676 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28697 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28698 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28712 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28718 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28724 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28739 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28843 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28850 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28878 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28884 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28893 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28900 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28907 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28909 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28915 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28920 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28925 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28926 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28927 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28936 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28941 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28952 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28959 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28983 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28986 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29003 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29034 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29041 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29044 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29047 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29051 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29062 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29081 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29300 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29318 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29320 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29328 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29331 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29340 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29347 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29354 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29382 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29383 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29387 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29399 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29413 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29475 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29508 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29596 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29609 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29646 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29648 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29650 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29653 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29660 | 1 | — | 0440-everyday-calculations.js |
| grown | 29663 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29665 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29744 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29746 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29785 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29792 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29794 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29795 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29797 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29797 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29799 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29801 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29804 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29808 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29808 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29810 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29811 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29812 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29814 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29816 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29829 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29833 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29834 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29838 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29897 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29907 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29917 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30015 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30089 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30138 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30215 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30255 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30261 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30319 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30326 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30328 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30348 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30349 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30350 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30352 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30355 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30356 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30402 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30421 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30427 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30433 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30482 | 4 | — | 0450-conversion.js |
| fuelTo | 30486 | 1 | — | 0450-conversion.js |
| fuelFrom | 30487 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30490 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30509 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30511 | 5 | — | 0460-statistics-1.js |
| statNum | 30517 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30532 | 5 | — | 0460-statistics-1.js |
| statVal | 30541 | 4 | — | 0460-statistics-1.js |
| statPlain | 30553 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30564 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30576 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30588 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30601 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30608 | 4 | — | 0460-statistics-1.js |
| statMedian | 30618 | 1 | — | 0460-statistics-1.js |
| statSum | 30622 | 5 | — | 0460-statistics-1.js |
| statOne | 30628 | 17 | — | 0460-statistics-1.js |
| allSame | 30648 | 1 | — | 0460-statistics-1.js |
| statLine | 30651 | 17 | — | 0460-statistics-1.js |
| statR2 | 30670 | 10 | — | 0460-statistics-1.js |
| statModels | 30681 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30798 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30812 | 1 | — | 0460-statistics-1.js |
| notePut | 30813 | 1 | — | 0460-statistics-1.js |
| noteSum | 30814 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30815 | 21 | — | 0460-statistics-1.js |
| slipKey | 30864 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30866 | 155 | — | 0460-statistics-1.js |
| importDecode | 31036 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31053 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31074 | 7 | — | 0460-statistics-1.js |
| importParse | 31082 | 33 | — | 0460-statistics-1.js |
| importFailText | 31115 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31126 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31141 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31216 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31240 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31246 | 2 | — | 0460-statistics-1.js |
| noteWord | 31250 | 1 | — | 0460-statistics-1.js |
| noteUses | 31252 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31266 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31944 | 9 | — | 0460-statistics-1.js |
| DISTS | 31954 | 7 | — | 0460-statistics-1.js |
| distCheck | 31963 | 7 | — | 0460-statistics-1.js |
| distPdf | 31971 | 14 | — | 0460-statistics-1.js |
| distMoments | 32006 | 7 | — | 0470-statistics-2.js |
| distRange | 32013 | 8 | — | 0470-statistics-2.js |
| distExpr | 32027 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32044 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32087 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32115 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32131 | 8 | — | 0470-statistics-2.js |
| tickNum | 32139 | 1 | — | 0470-statistics-2.js |
| binStep | 32143 | 10 | — | 0470-statistics-2.js |
| statPoly | 32154 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32175 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32177 | 1 | — | 0470-statistics-2.js |
| statsNow | 32183 | 1 | — | 0470-statistics-2.js |
| statsWith | 32190 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32202 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32225 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32239 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32981 | 5 | — | 0470-statistics-2.js |
| convertPane | 32988 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32995 | 230 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33431 | 1 | — | 0480-tools-1.js |
| toolMatches | 33432 | 6 | — | 0480-tools-1.js |
| toolTexts | 33443 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33456 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33465 | 4 | — | 0480-tools-1.js |
| toolMoment | 33474 | 1 | — | 0480-tools-1.js |
| toolCopy | 33475 | 1 | — | 0480-tools-1.js |
| toolKeep | 33476 | 1 | — | 0480-tools-1.js |
| toolMemo | 33478 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33479 | 1 | — | 0480-tools-1.js |
| itApi | 33480 | 8 | — | 0480-tools-1.js |
| loadCAD | 33489 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33495 | 4 | — | 0480-tools-1.js |
| cadApi | 33499 | 12 | — | 0480-tools-1.js |
| openCAD | 33511 | 4 | — | 0480-tools-1.js |
| pickCad | 33517 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33542 | 8 | — | 0480-tools-1.js |
| cadArrived | 33550 | 26 | — | 0480-tools-1.js |
| loadAR | 33577 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33580 | 4 | — | 0480-tools-1.js |
| arApi | 33586 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33593 | 3 | — | 0480-tools-1.js |
| loadTech | 33599 | 4 | — | 0480-tools-1.js |
| jsonOf | 33603 | 1 | — | 0480-tools-1.js |
| techApi | 33604 | 23 | — | 0480-tools-1.js |
| openTech | 33627 | 3 | — | 0480-tools-1.js |
| openToolLine | 33631 | 1 | — | 0480-tools-1.js |
| itKindOf | 33636 | 15 | — | 0480-tools-1.js |
| itWork | 33651 | 4 | — | 0480-tools-1.js |
| itPreview | 33656 | 8 | — | 0480-tools-1.js |
| itCommit | 33665 | 11 | — | 0480-tools-1.js |
| updateItBand | 33679 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33695 | 3 | — | 0480-tools-1.js |
| useTool | 33698 | 11 | — | 0480-tools-1.js |
| toolRow | 33709 | 5 | — | 0480-tools-1.js |
| openTools | 33714 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33780 | 2 | — | 0480-tools-1.js |
| PV | 33783 | 23 | — | 0480-tools-1.js |
| PHYS | 33808 | 144 | — | 0480-tools-1.js |
| sigDigits | 33953 | 8 | — | 0480-tools-1.js |
| sigRound | 33963 | 13 | — | 0480-tools-1.js |
| unitShow | 33977 | 1 | — | 0480-tools-1.js |
| supNum | 33978 | 1 | — | 0480-tools-1.js |
| unitDim | 33981 | 8 | — | 0480-tools-1.js |
| closedExpr | 33992 | 1 | — | 0480-tools-1.js |
| physValue | 33993 | 16 | — | 0480-tools-1.js |
| physParse | 34010 | 6 | — | 0480-tools-1.js |
| physSolve | 34022 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34069 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34266 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34267 | 1 | — | 0480-tools-1.js |
| prRng | 34270 | 5 | — | 0480-tools-1.js |
| prGcd | 34275 | 1 | — | 0480-tools-1.js |
| prQ | 34276 | 1 | — | 0480-tools-1.js |
| prQtext | 34277 | 1 | — | 0480-tools-1.js |
| prPoly | 34280 | 9 | — | 0480-tools-1.js |
| prMake | 34290 | 75 | — | 0480-tools-1.js |
| prSteps | 34366 | 1 | — | 0480-tools-1.js |
| prAsk | 34367 | 6 | — | 0480-tools-1.js |
| prAnswer | 34374 | 8 | — | 0480-tools-1.js |
| prParts | 34383 | 7 | — | 0480-tools-1.js |
| prJudge | 34391 | 23 | — | 0480-tools-1.js |
| prHint | 34415 | 11 | — | 0480-tools-1.js |
| prRedo | 34426 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34427 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34428 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34432 | 2 | — | 0480-tools-1.js |
| prIsIT | 34434 | 1 | — | 0480-tools-1.js |
| prSub | 34435 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34436 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34437 | 76 | — | 0480-tools-1.js |
| prAskIT | 34513 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34539 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34551 | 18 | — | 0480-tools-1.js |
| prHintIT | 34570 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34598 | 32 | — | 0480-tools-1.js |
| itGoName | 34746 | 6 | — | 0490-tools-2.js |
| itGo | 34752 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34757 | 23 | — | 0490-tools-2.js |
| openITIndex | 34780 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34794 | 13 | — | 0490-tools-2.js |
| prPrint | 34807 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34817 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34927 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35011 | 1 | — | 0490-tools-2.js |
| cardOf | 35020 | 1 | — | 0490-tools-2.js |
| levelName | 35021 | 1 | — | 0490-tools-2.js |
| openLearn | 35022 | 30 | — | 0490-tools-2.js |
| cardGraph | 35053 | 37 | — | 0490-tools-2.js |
| cardExample | 35094 | 18 | — | 0490-tools-2.js |
| cardSection | 35112 | 1 | — | 0490-tools-2.js |
| symLearned | 35129 | 1 | — | 0490-tools-2.js |
| symDictInto | 35130 | 25 | — | 0490-tools-2.js |
| symExample | 35159 | 7 | — | 0490-tools-2.js |
| symSlider | 35167 | 28 | — | 0490-tools-2.js |
| openSymCard | 35196 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35223 | 33 | — | 0490-tools-2.js |
| openCard | 35257 | 34 | — | 0490-tools-2.js |
| autoArgs | 35292 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35293 | 27 | — | 0490-tools-2.js |
| keyWhere | 35324 | 8 | — | 0490-tools-2.js |
| howShown | 35332 | 1 | — | 0490-tools-2.js |
| howGo | 35333 | 1 | — | 0490-tools-2.js |
| howRow | 35334 | 9 | — | 0490-tools-2.js |
| cardForLine | 35344 | 24 | — | 0490-tools-2.js |
| cardKeys | 35369 | 1 | — | 0490-tools-2.js |
| cardHow | 35374 | 7 | — | 0490-tools-2.js |
| lsE | 35382 | 1 | — | 0490-tools-2.js |
| lsS | 35383 | 1 | — | 0490-tools-2.js |
| ownText | 35385 | 1 | — | 0490-tools-2.js |
| lessonFill | 35396 | 10 | — | 0490-tools-2.js |
| prHow | 35408 | 1 | — | 0490-tools-2.js |
| unitSheet | 35411 | 10 | — | 0490-tools-2.js |
| newestLine | 35424 | 1 | — | 0490-tools-2.js |
| openToolId | 35425 | 1 | — | 0490-tools-2.js |
| open3dTry | 35426 | 7 | — | 0490-tools-2.js |
| needLine | 35433 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35434 | 36 | — | 0490-tools-2.js |
| openAppCard | 35470 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35489 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35494 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35502 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35514 | 8 | — | 0500-lists.js |
| openLists | 35522 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35546 | 2 | — | 0510-result-actions.js |
| copyActs | 35548 | 1 | — | 0510-result-actions.js |
| valueSheet | 35549 | 6 | — | 0510-result-actions.js |
| resultSheet | 35563 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35576 | 7 | — | 0510-result-actions.js |
| keepResult | 35590 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35765 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35973 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36015 | 1 | — | 0520-settings.js |
| updateChips | 36016 | 12 | — | 0520-settings.js |
| fitBar | 36036 | 6 | — | 0520-settings.js |
| fitEntry | 36061 | 27 | — | 0520-settings.js |
| fieldInSight | 36090 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36100 | 10 | — | 0520-settings.js |
| precisionOther | 36111 | 6 | — | 0520-settings.js |
| cycle | 36117 | 7 | — | 0520-settings.js |
| quickNow | 36128 | 1 | — | 0520-settings.js |
| quickSheet | 36129 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36151 | 6 | — | 0520-settings.js |
| saveSettings | 36162 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36180 | 5 | — | 0530-about.js |
| shareApp | 36186 | 6 | — | 0530-about.js |
| sendFeedback | 36194 | 9 | — | 0530-about.js |
| openAbout | 36203 | 51 | — | 0530-about.js |
| loadLicenses | 36255 | 10 | — | 0530-about.js |
| openLicenses | 36265 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36294 | 1 | — | 0540-pro.js |
| proPrompt | 36300 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36337 | 5 | — | 0540-pro.js |
| openTerms | 36345 | 1 | — | 0540-pro.js |
| cautionLine | 36351 | 4 | — | 0540-pro.js |
| joinSentences | 36356 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36361 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36373 | 1 | — | 0540-pro.js |
| PRO_LINE | 36375 | 24 | — | 0540-pro.js |
| PRO_INFO | 36400 | 32 | — | 0540-pro.js |
| proFeatures | 36436 | 7 | — | 0540-pro.js |
| proIco | 36466 | 6 | — | 0540-pro.js |
| freeFeatures | 36473 | 6 | — | 0540-pro.js |
| openPro | 36479 | 7 | — | 0540-pro.js |
| proStrip | 36490 | 18 | — | 0540-pro.js |
| fillPro | 36508 | 78 | — | 0540-pro.js |
| buyPro | 36586 | 4 | — | 0540-pro.js |
| restorePro | 36590 | 5 | — | 0540-pro.js |
| proChanged | 36596 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36612 | 30 | — | 0550-export.js |
| plainNumber | 36647 | 4 | — | 0550-export.js |
| clearHistImport | 36659 | 4 | histImport | 0550-export.js |
| importHistory | 36663 | 6 | histImport | 0550-export.js |
| csvContext | 36684 | 6 | — | 0550-export.js |
| readContext | 36690 | 13 | — | 0550-export.js |
| mapSnapshot | 36703 | 1 | — | 0550-export.js |
| fitFormOk | 36708 | 1 | — | 0550-export.js |
| histArith | 36709 | 1 | — | 0550-export.js |
| histValueOk | 36710 | 1 | — | 0550-export.js |
| saysExact | 36713 | 1 | — | 0550-export.js |
| keptValueOk | 36714 | 1 | — | 0550-export.js |
| histDec | 36722 | 1 | — | 0550-export.js |
| histKindCell | 36730 | 1 | — | 0550-export.js |
| histValueCell | 36738 | 1 | — | 0550-export.js |
| histSolFits | 36741 | 9 | — | 0550-export.js |
| histValueFits | 36753 | 21 | — | 0550-export.js |
| histToolFromFile | 36778 | 15 | — | 0550-export.js |
| exprForm | 36797 | 1 | — | 0550-export.js |
| histKeyExpr | 36798 | 1 | — | 0550-export.js |
| histFromComma | 36800 | 7 | — | 0550-export.js |
| histFromFile | 36811 | 6 | — | 0550-export.js |
| histExprFromFile | 36820 | 4 | — | 0550-export.js |
| histMinute | 36826 | 1 | — | 0550-export.js |
| histFileSame | 36839 | 23 | — | 0550-export.js |
| histAnswerKey | 36865 | 6 | — | 0550-export.js |
| histSameLine | 36874 | 2 | — | 0550-export.js |
| renumberRead | 36880 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36895 | 6 | — | 0550-export.js |
| parseHistoryFile | 36902 | 94 | — | 0550-export.js |
| histCsvKey | 37021 | 1 | — | 0550-export.js |
| readHistoryFile | 37030 | 85 | histPinned | 0550-export.js |
| historyFileText | 37119 | 1 | — | 0550-export.js |
| exportHistory | 37122 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37153 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37158 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37166 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37176 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37182 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37191 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37209 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37239 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37262 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37269 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37306 | 7 | — | 0570-back-pause.js |
| resetKeys | 37317 | 5 | — | 0570-back-pause.js |
| resetSheet | 37322 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37347 | 12 | — | 0570-back-pause.js |
| undoReady | 37361 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37365 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37367 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37370 | 7 | — | 0570-back-pause.js |
| resetAll | 37377 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37407 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37416 | 23 | — | 0570-back-pause.js |
| defsOf | 37439 | 1 | — | 0570-back-pause.js |
| namesGone | 37441 | 10 | — | 0570-back-pause.js |
| putBackLater | 37454 | 7 | — | 0570-back-pause.js |
| lostSheet | 37463 | 10 | — | 0570-back-pause.js |
| resetUndo | 37473 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37534 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37543 | 4 | — | 0570-back-pause.js |
| plainObj | 37547 | 1 | — | 0570-back-pause.js |
| keptInner | 37549 | 1 | — | 0570-back-pause.js |
| nameOk | 37551 | 1 | — | 0570-back-pause.js |
| textOk | 37552 | 1 | — | 0570-back-pause.js |
| defVarOk | 37553 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37554 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37557 | 2 | — | 0570-back-pause.js |
| backupValue | 37560 | 57 | — | 0570-back-pause.js |
| backupCheck | 37620 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37669 | 4 | — | 0570-back-pause.js |
| utf8Size | 37694 | 10 | — | 0570-back-pause.js |
| megabytes | 37704 | 1 | — | 0570-back-pause.js |
| groupedInt | 37705 | 1 | — | 0570-back-pause.js |
| backupOver | 37707 | 35 | — | 0570-back-pause.js |
| backupData | 37743 | 24 | — | 0570-back-pause.js |
| backupExport | 37767 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37804 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37818 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37836 | 13 | — | 0570-back-pause.js |
| backupArrived | 37850 | 7 | — | 0570-back-pause.js |
| backupSheet | 37858 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37888 | 1 | — | 0570-back-pause.js |
| defineEach | 37890 | 13 | — | 0570-back-pause.js |
| backupApply | 37903 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37954 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37955 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37988 | 3 | — | 0580-boot.js |
| activeSkin | 37991 | 1 | — | 0580-boot.js |
| skinFace | 37993 | 6 | — | 0580-boot.js |
| openSettingAt | 38000 | 8 | — | 0580-boot.js |
| openThemes | 38009 | 5 | — | 0580-boot.js |
| closeSkinTip | 38019 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38020 | 21 | skinTip | 0580-boot.js |
| tellBars | 38044 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38054 | 7 | — | 0580-boot.js |
| addKeyHint | 38062 | 4 | — | 0580-boot.js |
| syncKeyHints | 38066 | 6 | — | 0580-boot.js |
| fitKeyHints | 38074 | 13 | — | 0580-boot.js |
| applyTheme | 38088 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38119 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38144 | 19 | — | 0580-boot.js |
| chooseLanguage | 38166 | 5 | — | 0580-boot.js |
| langAutoLabel | 38172 | 5 | — | 0580-boot.js |
| langAutoNote | 38177 | 1 | — | 0580-boot.js |
| setLanguage | 38178 | 25 | — | 0580-boot.js |
| boot | 38227 | 29 | — | 0580-boot.js |
| startupMark | 38261 | 8 | — | 0580-boot.js |
| startEngine | 38269 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
