# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,885、ページの関数の一番上の関数 1,705、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23805 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31814 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30845 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25221 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5487 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23549 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32570 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26663 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28664 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14309 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35324 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17266 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25876 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22634 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9366 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33628 | 189 | tools | 0480-tools-1.js |
| build3d | 19942 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21627 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20712 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17489 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22426 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11784 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30445 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27032 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33377 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17009 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18052 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4926 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16761 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 15012 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11953 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1812 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2807 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28898 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11108 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1819 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2312 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27213 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8482 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2774 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27326 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30718 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1816 | 56 | 2 | keepLine, releaseKept |
| histSel | 1794 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1821 | 8 | 2 | liveCell, liveCellOff |
| page | 2103 | 7 | 2 | setPage, settingsChanged |
| sugData | 13058 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1796 | 5 | 2 | memAdd, memOp |
| backupTip | 37512 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1794 | 4 | 2 | closeNews, showNews |
| fromBand | 1822 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5418 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5418 | 3 | 2 | commit, commitWork |
| skinTip | 37577 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1794 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1821 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1892 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1820 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5418 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12442 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13058 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36215 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28090 | 4 | 1 | digitsMark |
| histReveal | 1825 | 3 | 1 | revealHistLine |
| pinch | 1952 | 3 | 1 | bindPinch |
| engineName | 35729 | 3 | 1 | startEngine |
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
| runStep | 9079 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9084 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9096 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9098 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9111 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9114 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9134 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9140 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9141 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9148 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9178 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9179 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9183 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9201 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9319 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9366 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9557 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9619 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9654 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9675 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10789 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10803 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10806 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10812 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10813 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10830 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10834 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10835 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10847 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10857 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10919 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10959 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11092 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11134 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11141 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11142 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11154 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11155 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11156 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11157 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11163 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11189 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11200 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11214 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11282 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11324 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11333 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11342 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11351 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11361 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11377 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11385 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11391 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11407 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11412 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11424 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11425 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11427 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11430 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11436 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11449 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11450 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11452 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11459 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11477 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11488 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11493 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11507 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11523 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11530 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11538 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11539 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11588 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11590 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11634 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11652 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11660 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11681 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11682 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11695 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11711 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11745 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11759 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11766 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11767 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11779 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11784 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11945 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11955 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11973 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11982 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12003 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12009 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12030 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12036 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12046 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12061 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12093 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12098 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12137 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12167 | 4 | — | 0150-a-line-of-the.js |
| layers | 12171 | 17 | — | 0150-a-line-of-the.js |
| panel | 12190 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12235 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12310 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12318 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12335 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12386 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12416 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12443 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12448 | 14 | — | 0160-examples.js |
| runStarter | 12462 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12472 | 1 | — | 0160-examples.js |
| useExample | 12614 | 4 | — | 0160-examples.js |
| openExamples | 12618 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12654 | 8 | — | 0170-catalogs.js |
| readCatalog | 12662 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 12700 | 7 | — | 0170-catalogs.js |
| catName | 12744 | 1 | — | 0170-catalogs.js |
| openCatalog | 12897 | 68 | — | 0170-catalogs.js |
| localName | 12970 | 8 | — | 0170-catalogs.js |
| catalogRow | 12978 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13018 | 6 | — | 0170-catalogs.js |
| argSep | 13026 | 1 | — | 0170-catalogs.js |
| syntaxText | 13027 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13038 | 4 | — | 0170-catalogs.js |
| useItem | 13042 | 5 | — | 0170-catalogs.js |
| unitText | 13084 | 5 | — | 0170-catalogs.js |
| loadSugData | 13089 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13096 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13124 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13140 | 15 | — | 0170-catalogs.js |
| unitsIn | 13157 | 14 | — | 0170-catalogs.js |
| unitNote | 13171 | 1 | — | 0170-catalogs.js |
| conversionChips | 13210 | 13 | — | 0170-catalogs.js |
| nameChips | 13225 | 40 | — | 0170-catalogs.js |
| unitCategory | 13266 | 4 | — | 0170-catalogs.js |
| showSuggest | 13270 | 11 | — | 0170-catalogs.js |
| applySuggest | 13282 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13309 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13351 | 62 | — | 0170-catalogs.js |
| argContext | 13419 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13437 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13474 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13506 | 1 | — | 0180-plot.js |
| topParts | 13508 | 12 | — | 0180-plot.js |
| topEquals | 13521 | 9 | — | 0180-plot.js |
| polarText | 13531 | 1 | — | 0180-plot.js |
| lineItems | 13533 | 28 | — | 0180-plot.js |
| equal2dKey | 13565 | 1 | — | 0180-plot.js |
| equal2dFor | 13566 | 9 | — | 0180-plot.js |
| plotItems | 13575 | 7 | — | 0180-plot.js |
| itemDefines | 13585 | 1 | — | 0180-plot.js |
| boxKind | 13600 | 1 | — | 0180-plot.js |
| tRange | 13602 | 1 | — | 0180-plot.js |
| sampleCurve | 13604 | 28 | — | 0180-plot.js |
| marchCells | 13634 | 48 | — | 0180-plot.js |
| gridAxis | 13682 | 1 | — | 0180-plot.js |
| computeImplicit | 13684 | 50 | — | 0180-plot.js |
| implicitWindow | 13735 | 8 | — | 0180-plot.js |
| shownExpr | 13746 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13758 | 1 | — | 0190-sliders.js |
| fkLetters | 13761 | 4 | — | 0190-sliders.js |
| sliderLetters | 13765 | 10 | — | 0190-sliders.js |
| withSliders | 13776 | 4 | — | 0190-sliders.js |
| sliderOf | 13783 | 9 | — | 0190-sliders.js |
| sliderSet | 13792 | 5 | — | 0190-sliders.js |
| sliderValues | 13797 | 5 | — | 0190-sliders.js |
| sliderShown | 13802 | 1 | — | 0190-sliders.js |
| sliderBox | 13805 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13933 | 22 | — | 0190-sliders.js |
| sliderGif | 13957 | 39 | — | 0190-sliders.js |
| frameWithBand | 13997 | 12 | — | 0190-sliders.js |
| closedCurve | 14011 | 6 | — | 0190-sliders.js |
| selfCrossings | 14023 | 35 | — | 0190-sliders.js |
| crossesItself | 14058 | 38 | — | 0190-sliders.js |
| polarCover | 14105 | 40 | — | 0190-sliders.js |
| overlapShare | 14145 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14185 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14216 | 1 | — | 0190-sliders.js |
| curveValue | 14217 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14235 | 23 | — | 0190-sliders.js |
| computeCurves | 14258 | 12 | — | 0190-sliders.js |
| curvesBox | 14271 | 8 | — | 0190-sliders.js |
| drawCurves | 14279 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14299 | 10 | — | 0190-sliders.js |
| openPlot | 14309 | 212 | — | 0190-sliders.js |
| openPlotWith | 14529 | 30 | — | 0190-sliders.js |
| askEngine | 14564 | 4 | — | 0190-sliders.js |
| askNumber | 14573 | 4 | — | 0190-sliders.js |
| askText | 14579 | 1 | — | 0190-sliders.js |
| withoutC | 14583 | 8 | — | 0190-sliders.js |
| applyPending | 14592 | 45 | — | 0190-sliders.js |
| compute | 14637 | 98 | — | 0190-sliders.js |
| autoView | 14735 | 50 | — | 0190-sliders.js |
| ctlRoom | 14786 | 4 | — | 0190-sliders.js |
| withoutRoom | 14791 | 5 | — | 0190-sliders.js |
| gifRoom | 14797 | 5 | — | 0190-sliders.js |
| niceStep | 14802 | 6 | — | 0190-sliders.js |
| fmt | 14809 | 7 | — | 0190-sliders.js |
| gridValues | 14818 | 8 | — | 0190-sliders.js |
| viewOk | 14827 | 4 | — | 0190-sliders.js |
| draw | 14831 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14942 | 27 | — | 0190-sliders.js |
| shortValue | 14971 | 10 | — | 0190-sliders.js |
| zoom | 14981 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15012 | 134 | — | 0190-sliders.js |
| showPoint | 15146 | 22 | — | 0190-sliders.js |
| setItems | 15169 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15201 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15249 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15250 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15255 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15271 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15275 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15276 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15291 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15320 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15330 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15351 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15410 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15414 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15425 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15436 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15446 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15472 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15488 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15509 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15523 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15542 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15562 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15575 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15602 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15604 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15609 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15632 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15652 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15675 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15681 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15688 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15707 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15738 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15750 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15763 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15765 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15770 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15776 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15777 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15779 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15780 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15787 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15798 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15826 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15894 | 62 | — | 0230-area.js |
| syncAreaBox | 15957 | 8 | — | 0230-area.js |
| setAreaOpen | 15967 | 11 | — | 0230-area.js |
| revToggled | 15980 | 11 | — | 0230-area.js |
| revFailed | 15999 | 6 | — | 0230-area.js |
| revLit | 16005 | 1 | — | 0230-area.js |
| revTo3d | 16006 | 25 | — | 0230-area.js |
| revHint | 16033 | 13 | — | 0230-area.js |
| revReady | 16048 | 7 | — | 0230-area.js |
| buildShapes | 16059 | 27 | — | 0230-area.js |
| buildShapes2d | 16086 | 1 | — | 0230-area.js |
| drawShape2d | 16089 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16101 | 23 | — | 0230-area.js |
| areaG | 16124 | 1 | — | 0230-area.js |
| areaTyped | 16128 | 1 | — | 0230-area.js |
| areaPairChanged | 16129 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16201 | 16 | — | 0230-area.js |
| findCrossings | 16221 | 35 | — | 0230-area.js |
| crossingsOver | 16259 | 12 | — | 0230-area.js |
| niceNumber | 16273 | 14 | — | 0230-area.js |
| short | 16287 | 1 | — | 0230-area.js |
| splitRoots | 16289 | 8 | — | 0230-area.js |
| computeArea | 16300 | 11 | — | 0230-area.js |
| areaNotDrawn | 16312 | 10 | — | 0230-area.js |
| areaKey | 16323 | 4 | — | 0230-area.js |
| showAreaMode | 16327 | 7 | — | 0230-area.js |
| setAreaMode | 16334 | 11 | — | 0230-area.js |
| revealArea | 16346 | 9 | — | 0230-area.js |
| computeAreaOnly | 16356 | 75 | — | 0230-area.js |
| seriesY | 16433 | 11 | — | 0230-area.js |
| drawArea | 16444 | 88 | — | 0230-area.js |
| fmtK | 16533 | 5 | — | 0230-area.js |
| revState | 16539 | 4 | — | 0230-area.js |
| revUndoable | 16543 | 12 | — | 0230-area.js |
| revRestore | 16555 | 7 | — | 0230-area.js |
| revOpen | 16563 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16582 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16583 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16585 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16590 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16602 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16605 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16620 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16654 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16661 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16669 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16690 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16700 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16704 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16759 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16761 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16899 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16926 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17009 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17155 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17187 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17200 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17216 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17217 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17219 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17231 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17244 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17251 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17255 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17266 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17472 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17489 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17654 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17672 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17675 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17699 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17719 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17726 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17751 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17764 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17830 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17943 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17978 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17991 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18021 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18043 | 1 | — | 0260-volume.js |
| shapeTo3d | 18045 | 7 | — | 0260-volume.js |
| buildVolume3d | 18052 | 143 | — | 0260-volume.js |
| volumeAuto | 18197 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18209 | 6 | — | 0260-volume.js |
| drawSphere | 18217 | 26 | — | 0260-volume.js |
| clearVolume | 18244 | 8 | — | 0260-volume.js |
| setVolumeShade | 18254 | 15 | — | 0260-volume.js |
| solidNow | 18277 | 7 | — | 0260-volume.js |
| showSolidValues | 18284 | 17 | — | 0260-volume.js |
| solidRefresh | 18302 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18307 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18314 | 30 | — | 0260-volume.js |
| volumeSetup | 18345 | 10 | — | 0260-volume.js |
| realRegion | 18365 | 10 | — | 0260-volume.js |
| findRealRegion | 18375 | 58 | — | 0260-volume.js |
| signChanges | 18434 | 9 | — | 0260-volume.js |
| polar | 18443 | 1 | — | 0260-volume.js |
| regionExpr | 18446 | 6 | — | 0260-volume.js |
| regionNumeric | 18454 | 10 | — | 0260-volume.js |
| regionDigits | 18465 | 1 | — | 0260-volume.js |
| regionExact | 18471 | 1 | — | 0260-volume.js |
| regionIntegral | 18474 | 9 | — | 0260-volume.js |
| aboutValue | 18484 | 1 | — | 0260-volume.js |
| computeVolume | 18487 | 32 | — | 0260-volume.js |
| encOffer | 18522 | 9 | — | 0260-volume.js |
| computeSurface | 18533 | 64 | — | 0260-volume.js |
| encD | 18620 | 1 | — | 0260-volume.js |
| encGrid | 18622 | 5 | — | 0260-volume.js |
| encParts | 18628 | 22 | — | 0260-volume.js |
| encEdge | 18652 | 14 | — | 0260-volume.js |
| nearSimples | 18667 | 12 | — | 0260-volume.js |
| nearSimple | 18679 | 1 | — | 0260-volume.js |
| shiftSq | 18681 | 1 | — | 0260-volume.js |
| encValues | 18683 | 1 | — | 0260-volume.js |
| encRound | 18685 | 39 | — | 0260-volume.js |
| encRect | 18726 | 33 | — | 0260-volume.js |
| encSum | 18761 | 28 | — | 0260-volume.js |
| encNumeric | 18791 | 6 | — | 0260-volume.js |
| encText | 18798 | 12 | — | 0260-volume.js |
| encExpr | 18812 | 13 | — | 0260-volume.js |
| encIntegral | 18827 | 20 | — | 0260-volume.js |
| encRegion | 18850 | 34 | — | 0260-volume.js |
| computeEnclosed | 18885 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18975 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18976 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18989 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19001 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19022 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19024 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19124 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19197 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19214 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19214 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19216 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19223 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19238 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19246 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19252 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19286 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19296 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19308 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19392 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19398 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19407 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19486 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19488 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19497 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19522 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19553 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19619 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19639 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19652 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19663 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19664 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19670 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19728 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19729 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19729 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19730 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19731 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19732 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19733 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19770 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19784 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19785 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19791 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19815 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19824 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19859 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19866 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19869 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19876 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19894 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19901 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 19929 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19936 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19941 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19942 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20130 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20143 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20193 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20201 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20217 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20251 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20269 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20270 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20277 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20283 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20295 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20300 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20315 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20334 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20355 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20405 | 10 | — | 0290-3d-plot-1.js |
| labText | 20416 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20419 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20420 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20431 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20446 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20451 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20470 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20485 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20514 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20516 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20518 | 1 | — | 0290-3d-plot-1.js |
| digits | 20520 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20530 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20534 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20541 | 29 | — | 0290-3d-plot-1.js |
| digText | 20571 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20580 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20582 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20584 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20588 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20600 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20680 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20689 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20705 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20712 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20885 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20912 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20941 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20962 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20974 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20987 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21000 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21058 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21061 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21090 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21168 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21199 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21240 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21285 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21292 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21298 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21307 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21312 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21318 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21319 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21320 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21324 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21325 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21326 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21334 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21386 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21410 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21467 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21497 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21530 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21554 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21561 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21620 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21627 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21838 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21857 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21900 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21903 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21904 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21906 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21910 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21916 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22031 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22080 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22100 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22235 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22248 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22305 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22426 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22591 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22634 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22835 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22856 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22858 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22869 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22888 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22919 | 1 | — | 0310-3d-plot-3.js |
| pp | 22921 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22924 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22931 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22941 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22948 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22986 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23026 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23034 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23041 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23071 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23073 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23080 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23097 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23111 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23186 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23301 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23371 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23400 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23453 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23478 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23537 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23549 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23801 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23805 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24592 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24605 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24626 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24657 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24877 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24878 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24880 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24889 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24890 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24892 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24895 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24896 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24902 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24913 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24914 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24927 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24960 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24974 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24994 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25017 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25041 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25061 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25078 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25083 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25089 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25103 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25104 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25121 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25147 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25158 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25182 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25195 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25221 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25761 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25767 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25769 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25788 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25846 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25850 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25856 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25864 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25876 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26078 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26140 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26143 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26146 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26147 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26148 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26174 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26181 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26193 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26202 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26222 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26245 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26251 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26255 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26274 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26312 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26356 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26392 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26393 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26399 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26401 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26413 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26426 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26438 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26449 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26468 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26481 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26503 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26510 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26522 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26527 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26572 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26600 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26615 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26663 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26883 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26908 | 14 | — | 0380-user-definitions.js |
| noteNames | 26923 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26942 | 8 | — | 0380-user-definitions.js |
| noArgument | 26951 | 1 | — | 0380-user-definitions.js |
| savedForm | 26953 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26958 | 30 | — | 0380-user-definitions.js |
| renameDef | 26992 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27003 | 5 | — | 0380-user-definitions.js |
| defsNow | 27009 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27015 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27031 | 1 | — | 0380-user-definitions.js |
| openDefs | 27032 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27187 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27195 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27214 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27242 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27252 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27253 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27262 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27273 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27283 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27327 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27348 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27360 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27373 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27386 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27387 | 28 | — | 0400-history-search-selection.js |
| selKey | 27420 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27421 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27445 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27470 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27478 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27507 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27515 | 12 | — | 0400-history-search-selection.js |
| selMore | 27527 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27600 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27605 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27617 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27618 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27634 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27643 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27673 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27687 | 7 | — | 0410-memory-keys.js |
| showMemory | 27694 | 10 | — | 0410-memory-keys.js |
| memOp | 27710 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27728 | 3 | — | 0410-memory-keys.js |
| memAdd | 27733 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27802 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27819 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27824 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27841 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27851 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27857 | 5 | — | 0420-what-is-new.js |
| closeNews | 27864 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27865 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27921 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27944 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27948 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27959 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27961 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27990 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28000 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28005 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28014 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28064 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28066 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28082 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28091 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28100 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28118 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28140 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28158 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28167 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28184 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28187 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28193 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28202 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28212 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28223 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28248 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28252 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28259 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28280 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28281 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28295 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28301 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28307 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28322 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28426 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28433 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28461 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28467 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28476 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28483 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28490 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28492 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28498 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28503 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28508 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28509 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28510 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28519 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28524 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28535 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28542 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28566 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28569 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28586 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28617 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28624 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28627 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28630 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28634 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28645 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28664 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28883 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28901 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28903 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28911 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28914 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28923 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28930 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28937 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28965 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28966 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28970 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28982 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28996 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29058 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29091 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29179 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29192 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29229 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29231 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29233 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29236 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29243 | 1 | — | 0440-everyday-calculations.js |
| grown | 29246 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29248 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29327 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29329 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29368 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29375 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29377 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29378 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29380 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29380 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29382 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29384 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29387 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29391 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29391 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29393 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29394 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29395 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29397 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29399 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29412 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29416 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29417 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29421 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29480 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29490 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29500 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29598 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29672 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29721 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29798 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29838 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29844 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29902 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29909 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29911 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29931 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29932 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29933 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29935 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29938 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29939 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29985 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30000 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30004 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30010 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30016 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30065 | 4 | — | 0450-conversion.js |
| fuelTo | 30069 | 1 | — | 0450-conversion.js |
| fuelFrom | 30070 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30073 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30092 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30094 | 5 | — | 0460-statistics-1.js |
| statNum | 30100 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30115 | 5 | — | 0460-statistics-1.js |
| statVal | 30124 | 4 | — | 0460-statistics-1.js |
| statPlain | 30136 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30147 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30159 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30171 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30184 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30191 | 4 | — | 0460-statistics-1.js |
| statMedian | 30201 | 1 | — | 0460-statistics-1.js |
| statSum | 30205 | 5 | — | 0460-statistics-1.js |
| statOne | 30211 | 17 | — | 0460-statistics-1.js |
| allSame | 30231 | 1 | — | 0460-statistics-1.js |
| statLine | 30234 | 17 | — | 0460-statistics-1.js |
| statR2 | 30253 | 10 | — | 0460-statistics-1.js |
| statModels | 30264 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30381 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30394 | 21 | — | 0460-statistics-1.js |
| slipKey | 30443 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30445 | 155 | — | 0460-statistics-1.js |
| importDecode | 30615 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30632 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30653 | 7 | — | 0460-statistics-1.js |
| importParse | 30661 | 33 | — | 0460-statistics-1.js |
| importFailText | 30694 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30705 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30720 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30795 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30819 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30825 | 2 | — | 0460-statistics-1.js |
| noteWord | 30829 | 1 | — | 0460-statistics-1.js |
| noteUses | 30831 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30845 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31519 | 9 | — | 0460-statistics-1.js |
| DISTS | 31529 | 7 | — | 0460-statistics-1.js |
| distCheck | 31538 | 7 | — | 0460-statistics-1.js |
| distPdf | 31546 | 14 | — | 0460-statistics-1.js |
| distMoments | 31581 | 7 | — | 0470-statistics-2.js |
| distRange | 31588 | 8 | — | 0470-statistics-2.js |
| distExpr | 31602 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31619 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31662 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31690 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31706 | 8 | — | 0470-statistics-2.js |
| tickNum | 31714 | 1 | — | 0470-statistics-2.js |
| binStep | 31718 | 10 | — | 0470-statistics-2.js |
| statPoly | 31729 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31750 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31752 | 1 | — | 0470-statistics-2.js |
| statsNow | 31758 | 1 | — | 0470-statistics-2.js |
| statsWith | 31765 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31777 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31800 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31814 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32556 | 5 | — | 0470-statistics-2.js |
| convertPane | 32563 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32570 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33000 | 1 | — | 0480-tools-1.js |
| toolMatches | 33001 | 6 | — | 0480-tools-1.js |
| toolTexts | 33012 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33025 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33034 | 4 | — | 0480-tools-1.js |
| toolMoment | 33043 | 1 | — | 0480-tools-1.js |
| toolCopy | 33044 | 1 | — | 0480-tools-1.js |
| toolKeep | 33045 | 1 | — | 0480-tools-1.js |
| toolMemo | 33047 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33048 | 1 | — | 0480-tools-1.js |
| itApi | 33049 | 8 | — | 0480-tools-1.js |
| loadCAD | 33058 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33064 | 4 | — | 0480-tools-1.js |
| cadApi | 33068 | 12 | — | 0480-tools-1.js |
| openCAD | 33080 | 4 | — | 0480-tools-1.js |
| pickCad | 33086 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33111 | 8 | — | 0480-tools-1.js |
| cadArrived | 33119 | 26 | — | 0480-tools-1.js |
| loadAR | 33146 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33149 | 4 | — | 0480-tools-1.js |
| arApi | 33155 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33162 | 3 | — | 0480-tools-1.js |
| loadTech | 33168 | 4 | — | 0480-tools-1.js |
| jsonOf | 33172 | 1 | — | 0480-tools-1.js |
| techApi | 33173 | 23 | — | 0480-tools-1.js |
| openTech | 33196 | 3 | — | 0480-tools-1.js |
| openToolLine | 33200 | 1 | — | 0480-tools-1.js |
| itKindOf | 33205 | 15 | — | 0480-tools-1.js |
| itWork | 33220 | 4 | — | 0480-tools-1.js |
| itPreview | 33225 | 8 | — | 0480-tools-1.js |
| itCommit | 33234 | 11 | — | 0480-tools-1.js |
| updateItBand | 33248 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33264 | 3 | — | 0480-tools-1.js |
| useTool | 33267 | 11 | — | 0480-tools-1.js |
| toolRow | 33278 | 5 | — | 0480-tools-1.js |
| openTools | 33283 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33349 | 2 | — | 0480-tools-1.js |
| PV | 33352 | 23 | — | 0480-tools-1.js |
| PHYS | 33377 | 144 | — | 0480-tools-1.js |
| sigDigits | 33522 | 8 | — | 0480-tools-1.js |
| sigRound | 33532 | 13 | — | 0480-tools-1.js |
| unitShow | 33546 | 1 | — | 0480-tools-1.js |
| supNum | 33547 | 1 | — | 0480-tools-1.js |
| unitDim | 33550 | 8 | — | 0480-tools-1.js |
| closedExpr | 33561 | 1 | — | 0480-tools-1.js |
| physValue | 33562 | 16 | — | 0480-tools-1.js |
| physParse | 33579 | 6 | — | 0480-tools-1.js |
| physSolve | 33586 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33628 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33825 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33826 | 1 | — | 0480-tools-1.js |
| prRng | 33829 | 5 | — | 0480-tools-1.js |
| prGcd | 33834 | 1 | — | 0480-tools-1.js |
| prQ | 33835 | 1 | — | 0480-tools-1.js |
| prQtext | 33836 | 1 | — | 0480-tools-1.js |
| prPoly | 33839 | 9 | — | 0480-tools-1.js |
| prMake | 33849 | 75 | — | 0480-tools-1.js |
| prSteps | 33925 | 1 | — | 0480-tools-1.js |
| prAsk | 33926 | 6 | — | 0480-tools-1.js |
| prAnswer | 33933 | 8 | — | 0480-tools-1.js |
| prParts | 33942 | 7 | — | 0480-tools-1.js |
| prJudge | 33950 | 23 | — | 0480-tools-1.js |
| prHint | 33974 | 11 | — | 0480-tools-1.js |
| prRedo | 33985 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33986 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33987 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33991 | 2 | — | 0480-tools-1.js |
| prIsIT | 33993 | 1 | — | 0480-tools-1.js |
| prSub | 33994 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33995 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33996 | 76 | — | 0480-tools-1.js |
| prAskIT | 34072 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34098 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34110 | 18 | — | 0480-tools-1.js |
| prHintIT | 34129 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34157 | 32 | — | 0480-tools-1.js |
| itGoName | 34305 | 6 | — | 0490-tools-2.js |
| itGo | 34311 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34316 | 23 | — | 0490-tools-2.js |
| openITIndex | 34339 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34353 | 13 | — | 0490-tools-2.js |
| prPrint | 34366 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34376 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34486 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34570 | 1 | — | 0490-tools-2.js |
| cardOf | 34579 | 1 | — | 0490-tools-2.js |
| levelName | 34580 | 1 | — | 0490-tools-2.js |
| openLearn | 34581 | 30 | — | 0490-tools-2.js |
| cardGraph | 34612 | 37 | — | 0490-tools-2.js |
| cardExample | 34653 | 18 | — | 0490-tools-2.js |
| cardSection | 34671 | 1 | — | 0490-tools-2.js |
| symLearned | 34688 | 1 | — | 0490-tools-2.js |
| symDictInto | 34689 | 25 | — | 0490-tools-2.js |
| symExample | 34718 | 7 | — | 0490-tools-2.js |
| symSlider | 34726 | 28 | — | 0490-tools-2.js |
| openSymCard | 34755 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34782 | 33 | — | 0490-tools-2.js |
| openCard | 34816 | 34 | — | 0490-tools-2.js |
| autoArgs | 34851 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34852 | 27 | — | 0490-tools-2.js |
| keyWhere | 34883 | 8 | — | 0490-tools-2.js |
| howShown | 34891 | 1 | — | 0490-tools-2.js |
| howGo | 34892 | 1 | — | 0490-tools-2.js |
| howRow | 34893 | 9 | — | 0490-tools-2.js |
| cardForLine | 34903 | 24 | — | 0490-tools-2.js |
| cardKeys | 34928 | 1 | — | 0490-tools-2.js |
| cardHow | 34933 | 7 | — | 0490-tools-2.js |
| lsE | 34941 | 1 | — | 0490-tools-2.js |
| lsS | 34942 | 1 | — | 0490-tools-2.js |
| ownText | 34944 | 1 | — | 0490-tools-2.js |
| lessonFill | 34955 | 10 | — | 0490-tools-2.js |
| prHow | 34967 | 1 | — | 0490-tools-2.js |
| unitSheet | 34970 | 10 | — | 0490-tools-2.js |
| newestLine | 34983 | 1 | — | 0490-tools-2.js |
| openToolId | 34984 | 1 | — | 0490-tools-2.js |
| open3dTry | 34985 | 7 | — | 0490-tools-2.js |
| needLine | 34992 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34993 | 36 | — | 0490-tools-2.js |
| openAppCard | 35029 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35048 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35053 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35061 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35073 | 8 | — | 0500-lists.js |
| openLists | 35081 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35105 | 2 | — | 0510-result-actions.js |
| copyActs | 35107 | 1 | — | 0510-result-actions.js |
| valueSheet | 35108 | 6 | — | 0510-result-actions.js |
| resultSheet | 35122 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35135 | 7 | — | 0510-result-actions.js |
| keepResult | 35149 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35324 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35532 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35574 | 1 | — | 0520-settings.js |
| updateChips | 35575 | 12 | — | 0520-settings.js |
| fitBar | 35595 | 6 | — | 0520-settings.js |
| fitEntry | 35620 | 27 | — | 0520-settings.js |
| fieldInSight | 35649 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35659 | 10 | — | 0520-settings.js |
| precisionOther | 35670 | 6 | — | 0520-settings.js |
| cycle | 35676 | 7 | — | 0520-settings.js |
| quickNow | 35687 | 1 | — | 0520-settings.js |
| quickSheet | 35688 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35710 | 6 | — | 0520-settings.js |
| saveSettings | 35721 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35739 | 5 | — | 0530-about.js |
| shareApp | 35745 | 6 | — | 0530-about.js |
| sendFeedback | 35753 | 9 | — | 0530-about.js |
| openAbout | 35762 | 51 | — | 0530-about.js |
| loadLicenses | 35814 | 10 | — | 0530-about.js |
| openLicenses | 35824 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35853 | 1 | — | 0540-pro.js |
| proPrompt | 35859 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35896 | 5 | — | 0540-pro.js |
| openTerms | 35904 | 1 | — | 0540-pro.js |
| cautionLine | 35910 | 4 | — | 0540-pro.js |
| joinSentences | 35915 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35920 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35932 | 1 | — | 0540-pro.js |
| PRO_LINE | 35934 | 24 | — | 0540-pro.js |
| PRO_INFO | 35959 | 32 | — | 0540-pro.js |
| proFeatures | 35995 | 7 | — | 0540-pro.js |
| proIco | 36025 | 6 | — | 0540-pro.js |
| freeFeatures | 36032 | 6 | — | 0540-pro.js |
| openPro | 36038 | 7 | — | 0540-pro.js |
| proStrip | 36049 | 18 | — | 0540-pro.js |
| fillPro | 36067 | 78 | — | 0540-pro.js |
| buyPro | 36145 | 4 | — | 0540-pro.js |
| restorePro | 36149 | 5 | — | 0540-pro.js |
| proChanged | 36155 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36171 | 30 | — | 0550-export.js |
| plainNumber | 36206 | 4 | — | 0550-export.js |
| clearHistImport | 36218 | 4 | histImport | 0550-export.js |
| importHistory | 36222 | 6 | histImport | 0550-export.js |
| csvContext | 36243 | 6 | — | 0550-export.js |
| readContext | 36249 | 13 | — | 0550-export.js |
| mapSnapshot | 36262 | 1 | — | 0550-export.js |
| fitFormOk | 36267 | 1 | — | 0550-export.js |
| histArith | 36268 | 1 | — | 0550-export.js |
| histValueOk | 36269 | 1 | — | 0550-export.js |
| saysExact | 36272 | 1 | — | 0550-export.js |
| keptValueOk | 36273 | 1 | — | 0550-export.js |
| histDec | 36281 | 1 | — | 0550-export.js |
| histKindCell | 36289 | 1 | — | 0550-export.js |
| histValueCell | 36297 | 1 | — | 0550-export.js |
| histSolFits | 36300 | 9 | — | 0550-export.js |
| histValueFits | 36312 | 21 | — | 0550-export.js |
| histToolFromFile | 36337 | 15 | — | 0550-export.js |
| exprForm | 36356 | 1 | — | 0550-export.js |
| histKeyExpr | 36357 | 1 | — | 0550-export.js |
| histFromComma | 36359 | 7 | — | 0550-export.js |
| histFromFile | 36370 | 6 | — | 0550-export.js |
| histExprFromFile | 36379 | 4 | — | 0550-export.js |
| histMinute | 36385 | 1 | — | 0550-export.js |
| histFileSame | 36398 | 23 | — | 0550-export.js |
| histAnswerKey | 36424 | 6 | — | 0550-export.js |
| histSameLine | 36433 | 2 | — | 0550-export.js |
| renumberRead | 36439 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36454 | 6 | — | 0550-export.js |
| parseHistoryFile | 36461 | 94 | — | 0550-export.js |
| histCsvKey | 36580 | 1 | — | 0550-export.js |
| readHistoryFile | 36589 | 85 | histPinned | 0550-export.js |
| historyFileText | 36678 | 1 | — | 0550-export.js |
| exportHistory | 36681 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36712 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36717 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36725 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36735 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36741 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36750 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36768 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36798 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36821 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36828 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36865 | 7 | — | 0570-back-pause.js |
| resetKeys | 36876 | 5 | — | 0570-back-pause.js |
| resetSheet | 36881 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36906 | 12 | — | 0570-back-pause.js |
| undoReady | 36920 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36924 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36926 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36929 | 7 | — | 0570-back-pause.js |
| resetAll | 36936 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36966 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36975 | 23 | — | 0570-back-pause.js |
| defsOf | 36998 | 1 | — | 0570-back-pause.js |
| namesGone | 37000 | 10 | — | 0570-back-pause.js |
| putBackLater | 37013 | 7 | — | 0570-back-pause.js |
| lostSheet | 37022 | 10 | — | 0570-back-pause.js |
| resetUndo | 37032 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37093 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37102 | 4 | — | 0570-back-pause.js |
| plainObj | 37106 | 1 | — | 0570-back-pause.js |
| keptInner | 37108 | 1 | — | 0570-back-pause.js |
| nameOk | 37110 | 1 | — | 0570-back-pause.js |
| textOk | 37111 | 1 | — | 0570-back-pause.js |
| defVarOk | 37112 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37113 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37116 | 2 | — | 0570-back-pause.js |
| backupValue | 37119 | 57 | — | 0570-back-pause.js |
| backupCheck | 37179 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37228 | 4 | — | 0570-back-pause.js |
| utf8Size | 37253 | 10 | — | 0570-back-pause.js |
| megabytes | 37263 | 1 | — | 0570-back-pause.js |
| groupedInt | 37264 | 1 | — | 0570-back-pause.js |
| backupOver | 37266 | 35 | — | 0570-back-pause.js |
| backupData | 37302 | 24 | — | 0570-back-pause.js |
| backupExport | 37326 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37363 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37377 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37395 | 13 | — | 0570-back-pause.js |
| backupArrived | 37409 | 7 | — | 0570-back-pause.js |
| backupSheet | 37417 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37447 | 1 | — | 0570-back-pause.js |
| defineEach | 37449 | 13 | — | 0570-back-pause.js |
| backupApply | 37462 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37513 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37514 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37547 | 3 | — | 0580-boot.js |
| activeSkin | 37550 | 1 | — | 0580-boot.js |
| skinFace | 37552 | 6 | — | 0580-boot.js |
| openSettingAt | 37559 | 8 | — | 0580-boot.js |
| openThemes | 37568 | 5 | — | 0580-boot.js |
| closeSkinTip | 37578 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37579 | 21 | skinTip | 0580-boot.js |
| tellBars | 37603 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37613 | 7 | — | 0580-boot.js |
| addKeyHint | 37621 | 4 | — | 0580-boot.js |
| syncKeyHints | 37625 | 6 | — | 0580-boot.js |
| fitKeyHints | 37633 | 13 | — | 0580-boot.js |
| applyTheme | 37647 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37678 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37703 | 19 | — | 0580-boot.js |
| chooseLanguage | 37725 | 5 | — | 0580-boot.js |
| langAutoLabel | 37731 | 5 | — | 0580-boot.js |
| langAutoNote | 37736 | 1 | — | 0580-boot.js |
| setLanguage | 37737 | 25 | — | 0580-boot.js |
| boot | 37786 | 29 | — | 0580-boot.js |
| startupMark | 37820 | 8 | — | 0580-boot.js |
| startEngine | 37828 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
