# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,411、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24814 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32992 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32010 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26234 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5790 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33915 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24558 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27689 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29813 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14884 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36772 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18266 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26904 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23643 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9764 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20949 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35063 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22636 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21721 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18489 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12288 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23435 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31603 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28118 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19053 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34758 | 146 | tools | 0480-tools-1.js |
| revShells | 17745 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18009 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5086 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15588 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12458 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1904 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2899 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1725 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11506 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1911 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2404 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28299 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8879 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2866 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28412 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31882 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1908 | 57 | 2 | keepLine, releaseKept |
| histSel | 1885 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1913 | 8 | 2 | liveCell, liveCellOff |
| page | 2195 | 8 | 2 | setPage, settingsChanged |
| sugData | 13626 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1887 | 5 | 2 | memAdd, memOp |
| backupTip | 38971 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1885 | 4 | 2 | closeNews, showNews |
| fromBand | 1914 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5712 | 4 | 2 | commit, commitWork |
| stopping | 5712 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39036 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1885 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1913 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1984 | 2 | 2 | autoFold, foldKeys |
| refitT | 880 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 964 | 1 | 2 | openSettings, saveSettings |
| livePending | 1912 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3629 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5712 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12947 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13626 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37665 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38279 | 1 | 2 | fileSaved, saveText |
| S | 929 | 81 | 1 | openSettings |
| NF | 996 | 46 | 1 | applyNumFmt |
| commaMode | 996 | 30 | 1 | applyNumFmt |
| engineReady | 3629 | 12 | 1 | startEngine |
| ansNos | 1743 | 10 | 1 | setAnsNos |
| PRO | 1283 | 6 | 1 | proChanged |
| dualKeys | 2404 | 6 | 1 | applyDualKeys |
| keysFolded | 2448 | 6 | 1 | foldKeys |
| rpnKeys | 2359 | 5 | 1 | buildKeypad |
| histTouching | 1927 | 4 | 1 | histTouchEnd |
| digitsSeen | 29229 | 4 | 1 | digitsMark |
| histReveal | 1917 | 3 | 1 | revealHistLine |
| pinch | 2044 | 3 | 1 | bindPinch |
| engineName | 37177 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1912 | 2 | 1 | showPreview |
| progEl | 2576 | 2 | 1 | progBand |
| rpnEl | 2776 | 2 | 1 | rpnPaint |
| previewTimer | 3629 | 2 | 1 | exprChanged |
| busyTimer | 5712 | 2 | 1 | commitWork |
| flashTimer | 6083 | 2 | 1 | flashRecorded |
| iRad | 15999 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 858 | 1 | — | 0040-settings.js |
| clampText | 859 | 1 | — | 0040-settings.js |
| textFactor | 860 | 1 | — | 0040-settings.js |
| textScale | 861 | 1 | — | 0040-settings.js |
| histScale | 862 | 1 | — | 0040-settings.js |
| wrapMode | 870 | 1 | — | 0040-settings.js |
| wrapChars | 871 | 1 | — | 0040-settings.js |
| applyWrap | 872 | 5 | — | 0040-settings.js |
| applyTextSize | 881 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 897 | 5 | refitT | 0040-settings.js |
| setTextFactor | 904 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 978 | 4 | — | 0050-number-format.js |
| localeFormat | 985 | 11 | — | 0050-number-format.js |
| groupLike | 1003 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1018 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1058 | 14 | — | 0050-number-format.js |
| isDigit | 1072 | 1 | — | 0050-number-format.js |
| ungroupDots | 1078 | 5 | — | 0050-number-format.js |
| unApart | 1086 | 1 | — | 0050-number-format.js |
| toInternal | 1087 | 12 | — | 0050-number-format.js |
| basedPoint | 1100 | 1 | — | 0050-number-format.js |
| toDisplay | 1105 | 1 | — | 0050-number-format.js |
| answerDisplay | 1107 | 1 | — | 0050-number-format.js |
| withSigns | 1108 | 7 | — | 0050-number-format.js |
| displayed | 1115 | 8 | — | 0050-number-format.js |
| mathSource | 1140 | 13 | — | 0050-number-format.js |
| commaMath | 1154 | 17 | — | 0050-number-format.js |
| decSign | 1172 | 1 | — | 0050-number-format.js |
| digitSpaces | 1184 | 27 | — | 0050-number-format.js |
| groupedRun | 1214 | 11 | — | 0050-number-format.js |
| barsProblem | 1228 | 5 | — | 0050-number-format.js |
| formatProblem | 1234 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1284 | 8 | — | 0060-pro.js |
| proOffered | 1292 | 1 | — | 0060-pro.js |
| hasPro | 1293 | 1 | — | 0060-pro.js |
| proGate | 1364 | 6 | — | 0060-pro.js |
| maxPrecision | 1370 | 1 | — | 0060-pro.js |
| try3dLeft | 1380 | 4 | — | 0060-pro.js |
| can3d | 1384 | 1 | — | 0060-pro.js |
| may3d | 1386 | 1 | — | 0060-pro.js |
| open3dOk | 1388 | 6 | — | 0060-pro.js |
| startTry3d | 1394 | 6 | — | 0060-pro.js |
| endTry3d | 1401 | 7 | — | 0060-pro.js |
| showTry3d | 1408 | 1 | — | 0060-pro.js |
| trycadLeft | 1413 | 1 | — | 0060-pro.js |
| trycadMark | 1417 | 1 | — | 0060-pro.js |
| trycadWasOn | 1418 | 1 | — | 0060-pro.js |
| cadOk | 1419 | 12 | — | 0060-pro.js |
| endTrycad | 1431 | 6 | — | 0060-pro.js |
| left3d | 1439 | 6 | — | 0060-pro.js |
| reviewApi | 1469 | 4 | — | 0060-pro.js |
| reviewRec | 1473 | 1 | — | 0060-pro.js |
| installTime | 1481 | 6 | — | 0060-pro.js |
| reviewWhy | 1488 | 22 | — | 0060-pro.js |
| reviewMoment | 1511 | 6 | — | 0060-pro.js |
| askReview | 1517 | 6 | — | 0060-pro.js |
| reviewNote | 1523 | 1 | — | 0060-pro.js |
| noteUse | 1529 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1534 | 9 | — | 0060-pro.js |
| reviewDone | 1544 | 7 | — | 0060-pro.js |
| decimalsOnly | 1558 | 1 | — | 0060-pro.js |
| withFraction | 1560 | 1 | — | 0060-pro.js |
| optsFor | 1561 | 4 | — | 0060-pro.js |
| addNotes | 1568 | 4 | — | 0060-pro.js |
| exactBeside | 1575 | 4 | — | 0060-pro.js |
| plainerForms | 1579 | 19 | — | 0060-pro.js |
| engineOpts | 1598 | 7 | — | 0060-pro.js |
| timeLimit | 1630 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1648 | 14 | — | 0070-history.js |
| histLineCheck | 1690 | 16 | — | 0070-history.js |
| validAnsNo | 1706 | 1 | — | 0070-history.js |
| histNoOf | 1724 | 1 | — | 0070-history.js |
| numberLines | 1727 | 6 | histNo | 0070-history.js |
| ansSkip | 1742 | 1 | — | 0070-history.js |
| setAnsNos | 1751 | 4 | ansNos | 0070-history.js |
| ansOf | 1757 | 13 | — | 0070-history.js |
| ansFollowHistory | 1772 | 9 | — | 0070-history.js |
| ansOfNow | 1782 | 7 | — | 0070-history.js |
| keepAsAns | 1791 | 15 | — | 0070-history.js |
| ansAgain | 1806 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1829 | 6 | — | 0070-history.js |
| ansNowAt | 1836 | 6 | — | 0070-history.js |
| toAsk | 1857 | 1 | — | 0070-history.js |
| askUses | 1858 | 16 | — | 0070-history.js |
| saveHistoryNow | 1875 | 1 | — | 0070-history.js |
| trimHistory | 1878 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1938 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1944 | 1 | — | 0080-elements-1.js |
| histUser | 1945 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1946 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1972 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1987 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1998 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2020 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2026 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2045 | 1 | — | 0080-elements-1.js |
| pinchApply | 2048 | 9 | — | 0080-elements-1.js |
| freezeLong | 2061 | 9 | — | 0080-elements-1.js |
| thawLong | 2070 | 1 | — | 0080-elements-1.js |
| bindPinch | 2071 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2181 | 1 | — | 0080-elements-1.js |
| makeKey | 2220 | 46 | — | 0080-elements-1.js |
| bindPress | 2269 | 25 | — | 0080-elements-1.js |
| openVarPop | 2297 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2309 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2315 | 1 | — | 0080-elements-1.js |
| symPage | 2319 | 23 | — | 0080-elements-1.js |
| symFields | 2343 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2360 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2406 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2429 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2430 | 12 | — | 0080-elements-1.js |
| foldKeys | 2449 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2465 | 35 | — | 0080-elements-1.js |
| setPage | 2500 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2513 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2526 | 9 | — | 0080-elements-1.js |
| progOn | 2546 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2547 | 4 | — | 0080-elements-1.js |
| progType | 2552 | 7 | — | 0080-elements-1.js |
| progInt | 2560 | 5 | — | 0080-elements-1.js |
| progParts | 2565 | 11 | — | 0080-elements-1.js |
| progBand | 2577 | 10 | progEl | 0080-elements-1.js |
| progSave | 2587 | 1 | — | 0080-elements-1.js |
| rpnClean | 2603 | 10 | — | 0080-elements-1.js |
| rpnItem | 2614 | 8 | — | 0080-elements-1.js |
| rpnLine | 2623 | 1 | — | 0080-elements-1.js |
| rpnFill | 2625 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2632 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2639 | 1 | — | 0080-elements-1.js |
| rpnSave | 2641 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2642 | 1 | — | 0080-elements-1.js |
| rpnKey | 2646 | 7 | — | 0080-elements-1.js |
| rpnArg | 2656 | 14 | — | 0080-elements-1.js |
| rpnWork | 2673 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2683 | 1 | — | 0080-elements-1.js |
| rpnTake | 2684 | 16 | — | 0080-elements-1.js |
| rpnOp | 2700 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2725 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2736 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2747 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2753 | 7 | — | 0080-elements-1.js |
| rpnShown | 2764 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2777 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2806 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2809 | 6 | — | 0080-elements-1.js |
| progRefresh | 2816 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2821 | 37 | — | 0080-elements-1.js |
| offerUndo | 2867 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2872 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2890 | 6 | — | 0080-elements-1.js |
| nfOpts | 2900 | 1 | — | 0080-elements-1.js |
| tgt | 2904 | 1 | — | 0080-elements-1.js |
| boxed | 2904 | 1 | — | 0080-elements-1.js |
| targetChanged | 2907 | 1 | — | 0080-elements-1.js |
| boxSelected | 2909 | 1 | — | 0080-elements-1.js |
| stepOver | 2911 | 1 | — | 0080-elements-1.js |
| insert | 2912 | 34 | — | 0080-elements-1.js |
| naturalKey | 2951 | 17 | — | 0080-elements-1.js |
| naturalMove | 2970 | 11 | — | 0080-elements-1.js |
| mlOn | 2989 | 1 | — | 0080-elements-1.js |
| mlSetup | 3000 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3031 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3033 | 1 | — | 0080-elements-1.js |
| mlFromField | 3037 | 22 | — | 0080-elements-1.js |
| mlPlain | 3059 | 5 | — | 0080-elements-1.js |
| mlChanged | 3066 | 9 | — | 0080-elements-1.js |
| mlText | 3075 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3076 | 2 | — | 0080-elements-1.js |
| mlWords | 3079 | 5 | — | 0080-elements-1.js |
| mlInsert | 3085 | 14 | — | 0080-elements-1.js |
| mlAction | 3100 | 8 | — | 0080-elements-1.js |
| action | 3108 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3198 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3317 | 14 | — | 0080-elements-1.js |
| autosize | 3331 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3353 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3360 | 15 | — | 0080-elements-1.js |
| revealX | 3375 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3398 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3433 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3434 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3470 | 1 | — | 0086-key-modes.js |
| kmParen | 3472 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3478 | 5 | — | 0086-key-modes.js |
| kmBuild | 3483 | 12 | — | 0086-key-modes.js |
| firstModes | 3496 | 5 | — | 0086-key-modes.js |
| kmTitle | 3501 | 1 | — | 0086-key-modes.js |
| kmChoose | 3502 | 5 | — | 0086-key-modes.js |
| kmSet | 3507 | 4 | — | 0086-key-modes.js |
| kmSync | 3512 | 23 | — | 0086-key-modes.js |
| kmLeave | 3536 | 1 | — | 0086-key-modes.js |
| focusExpr | 3537 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3551 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3570 | 9 | — | 0090-elements-2.js |
| givenExpr | 3586 | 33 | — | 0090-elements-2.js |
| normalizeField | 3619 | 7 | — | 0090-elements-2.js |
| noteField | 3636 | 9 | — | 0090-elements-2.js |
| stepField | 3645 | 13 | — | 0090-elements-2.js |
| syncTyping | 3660 | 1 | — | 0090-elements-2.js |
| exprChanged | 3661 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3682 | 1 | — | 0090-elements-2.js |
| asRead | 3683 | 1 | — | 0090-elements-2.js |
| treeProblem | 3685 | 23 | — | 0090-elements-2.js |
| isOpen | 3709 | 1 | — | 0090-elements-2.js |
| updateMathView | 3713 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3746 | 9 | — | 0090-elements-2.js |
| mathMarks | 3758 | 9 | — | 0090-elements-2.js |
| naturalSource | 3773 | 8 | — | 0090-elements-2.js |
| revealAt | 3781 | 10 | — | 0090-elements-2.js |
| revealIn | 3792 | 5 | — | 0090-elements-2.js |
| inputNotes | 3843 | 72 | — | 0090-elements-2.js |
| withNotes | 3917 | 10 | — | 0090-elements-2.js |
| previewFor | 3929 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3954 | 9 | — | 0090-elements-2.js |
| previewRefs | 3966 | 9 | — | 0090-elements-2.js |
| stopPreview | 3977 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3978 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4017 | 17 | — | 0090-elements-2.js |
| resultOf | 4036 | 1 | — | 0090-elements-2.js |
| shownText | 4037 | 6 | — | 0090-elements-2.js |
| displayResult | 4043 | 7 | — | 0090-elements-2.js |
| typedAgain | 4054 | 5 | — | 0090-elements-2.js |
| copyResultText | 4059 | 5 | — | 0090-elements-2.js |
| latexOf | 4067 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4101 | 20 | — | 0090-elements-2.js |
| ungroupText | 4123 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4129 | 4 | — | 0090-elements-2.js |
| resultText | 4133 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4144 | 40 | — | 0090-elements-2.js |
| supText | 4197 | 1 | — | 0090-elements-2.js |
| topApprox | 4199 | 13 | — | 0090-elements-2.js |
| answerWords | 4215 | 6 | — | 0090-elements-2.js |
| resultLines | 4222 | 7 | — | 0090-elements-2.js |
| hasUnits | 4230 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4238 | 7 | — | 0090-elements-2.js |
| numberNodes | 4248 | 41 | — | 0090-elements-2.js |
| plainInto | 4290 | 14 | — | 0090-elements-2.js |
| groupText | 4310 | 14 | — | 0090-elements-2.js |
| mathWords | 4328 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4392 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4423 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4460 | 7 | — | 0090-elements-2.js |
| showResult | 4467 | 20 | — | 0090-elements-2.js |
| showReply | 4487 | 1 | — | 0090-elements-2.js |
| fitLines | 4490 | 34 | — | 0090-elements-2.js |
| isMathWord | 4527 | 1 | — | 0090-elements-2.js |
| mathResult | 4530 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4743 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4744 | 6 | — | 0090-elements-2.js |
| argName | 4830 | 8 | — | 0090-elements-2.js |
| argNames | 4838 | 1 | — | 0090-elements-2.js |
| kindText | 4839 | 7 | — | 0090-elements-2.js |
| localMessage | 4848 | 16 | — | 0090-elements-2.js |
| sayable | 4872 | 1 | — | 0090-elements-2.js |
| POLE | 4873 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4874 | 1 | — | 0090-elements-2.js |
| typedCall | 4876 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4880 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4891 | 1 | — | 0100-giac-1.js |
| casKind | 4895 | 4 | — | 0100-giac-1.js |
| lateReply | 4899 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4901 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4914 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4915 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4925 | 7 | — | 0100-giac-1.js |
| casHint | 4933 | 13 | — | 0100-giac-1.js |
| casLoad | 4949 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4953 | 9 | — | 0100-giac-1.js |
| casFailText | 4964 | 1 | — | 0100-giac-1.js |
| casPlain | 4971 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4972 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4977 | 6 | — | 0100-giac-1.js |
| casChecks | 4986 | 1 | — | 0100-giac-1.js |
| casSame | 4987 | 1 | — | 0100-giac-1.js |
| casClose | 4987 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4988 | 1 | — | 0100-giac-1.js |
| casCheck | 4988 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4995 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5025 | 21 | — | 0100-giac-1.js |
| casAngled | 5051 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5057 | 16 | — | 0100-giac-1.js |
| casSigned | 5076 | 9 | — | 0100-giac-1.js |
| casTry | 5086 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5234 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5257 | 65 | — | 0100-giac-1.js |
| whyNone | 5323 | 6 | — | 0100-giac-1.js |
| topArgs | 5330 | 10 | — | 0100-giac-1.js |
| orderNote | 5342 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5345 | 1 | — | 0100-giac-1.js |
| engineForm | 5346 | 1 | — | 0100-giac-1.js |
| exactAgain | 5357 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5368 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5406 | 15 | — | 0100-giac-1.js |
| quantityName | 5421 | 1 | — | 0100-giac-1.js |
| dimText | 5423 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5435 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5445 | 11 | — | 0100-giac-1.js |
| targetOf | 5457 | 19 | — | 0100-giac-1.js |
| dimSum | 5477 | 1 | — | 0100-giac-1.js |
| powersOf | 5478 | 1 | — | 0100-giac-1.js |
| sourceOf | 5480 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5499 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5500 | 1 | — | 0100-giac-1.js |
| otherKind | 5501 | 1 | — | 0100-giac-1.js |
| nearKind | 5504 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5562 | 25 | — | 0100-giac-1.js |
| showPreview | 5595 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5607 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5608 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5609 | 39 | — | 0100-giac-1.js |
| inchHint | 5651 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5665 | 1 | — | 0100-giac-1.js |
| symbolNote | 5668 | 21 | — | 0100-giac-1.js |
| inNote | 5690 | 4 | — | 0100-giac-1.js |
| inchNote | 5694 | 10 | — | 0100-giac-1.js |
| cutMessage | 5705 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5727 | 1 | — | 0100-giac-1.js |
| fieldStep | 5728 | 1 | — | 0100-giac-1.js |
| later | 5729 | 1 | — | 0100-giac-1.js |
| waits | 5730 | 1 | — | 0100-giac-1.js |
| commit | 5751 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5770 | 5 | — | 0100-giac-1.js |
| unanswered | 5777 | 7 | — | 0100-giac-1.js |
| exactCame | 5787 | 3 | — | 0100-giac-1.js |
| commitWork | 5790 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6075 | 1 | — | 0100-giac-1.js |
| keptStale | 6076 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6080 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6084 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6094 | 12 | — | 0100-giac-1.js |
| keepLine | 6106 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6147 | 20 | — | 0100-giac-1.js |
| releaseKept | 6169 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6201 | 1 | — | 0100-giac-1.js |
| keptCut | 6208 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6259 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6284 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6317 | 16 | — | 0100-giac-1.js |
| definitionKept | 6335 | 23 | — | 0100-giac-1.js |
| definitionMade | 6358 | 11 | — | 0100-giac-1.js |
| setInput | 6369 | 12 | — | 0100-giac-1.js |
| hasAns | 6387 | 1 | — | 0110-giac-2.js |
| ansResolved | 6388 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6409 | 7 | — | 0110-giac-2.js |
| announce | 6441 | 7 | — | 0110-giac-2.js |
| formBoxes | 6474 | 1 | — | 0110-giac-2.js |
| cfRow | 6476 | 1 | — | 0110-giac-2.js |
| cfCol | 6477 | 1 | — | 0110-giac-2.js |
| cfOp | 6478 | 1 | — | 0110-giac-2.js |
| cfBig | 6479 | 1 | — | 0110-giac-2.js |
| cfT | 6480 | 1 | — | 0110-giac-2.js |
| cfLbl | 6481 | 1 | — | 0110-giac-2.js |
| textWidth | 6581 | 1 | — | 0110-giac-2.js |
| cfTeX | 6583 | 1 | — | 0110-giac-2.js |
| renderTeX | 6584 | 4 | — | 0110-giac-2.js |
| scanBox | 6592 | 11 | — | 0110-giac-2.js |
| boxText | 6604 | 5 | — | 0110-giac-2.js |
| asUnknown | 6612 | 5 | — | 0110-giac-2.js |
| formUnknown | 6620 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6622 | 9 | — | 0110-giac-2.js |
| formVar | 6632 | 5 | — | 0110-giac-2.js |
| formValue | 6637 | 10 | — | 0110-giac-2.js |
| eqNames | 6648 | 4 | — | 0110-giac-2.js |
| countEq | 6652 | 1 | — | 0110-giac-2.js |
| formProblems | 6654 | 36 | — | 0110-giac-2.js |
| formMissing | 6691 | 9 | — | 0110-giac-2.js |
| openForm | 6701 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6824 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6886 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6910 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6960 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6964 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6999 | 7 | — | 0110-giac-2.js |
| showCellPos | 7006 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7011 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7040 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7050 | 1 | — | 0110-giac-2.js |
| buildEquations | 7051 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7085 | 2 | — | 0110-giac-2.js |
| removeEquation | 7087 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7098 | 6 | — | 0110-giac-2.js |
| eqSide | 7105 | 5 | — | 0110-giac-2.js |
| solveExpr | 7110 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7124 | 4 | — | 0110-giac-2.js |
| closeForm | 7128 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7140 | 4 | — | 0110-giac-2.js |
| focusBox | 7147 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7156 | 11 | — | 0110-giac-2.js |
| formEnter | 7170 | 17 | — | 0110-giac-2.js |
| formChanged | 7187 | 68 | — | 0110-giac-2.js |
| revealResult | 7259 | 14 | — | 0110-giac-2.js |
| formInsert | 7274 | 17 | — | 0110-giac-2.js |
| formCalculate | 7291 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7324 | 8 | — | 0110-giac-2.js |
| formRestore | 7332 | 8 | — | 0110-giac-2.js |
| formRemember | 7341 | 19 | — | 0110-giac-2.js |
| keepDraft | 7363 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7368 | 5 | — | 0110-giac-2.js |
| formStep | 7374 | 14 | — | 0110-giac-2.js |
| formClear | 7388 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7399 | 23 | — | 0110-giac-2.js |
| matrixCells | 7423 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7433 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7446 | 8 | — | 0110-giac-2.js |
| tableIn | 7463 | 18 | — | 0110-giac-2.js |
| splitRow | 7481 | 1 | — | 0110-giac-2.js |
| pasteValue | 7497 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7505 | 10 | — | 0110-giac-2.js |
| pastedValues | 7516 | 7 | — | 0110-giac-2.js |
| pastedCells | 7524 | 8 | — | 0110-giac-2.js |
| pasteText | 7534 | 6 | — | 0110-giac-2.js |
| clipApi | 7543 | 1 | — | 0110-giac-2.js |
| clipShow | 7546 | 4 | — | 0110-giac-2.js |
| clipLook | 7550 | 8 | — | 0110-giac-2.js |
| clipPaste | 7558 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7571 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7640 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7649 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7678 | 27 | — | 0110-giac-2.js |
| parseBlock | 7706 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7720 | 21 | — | 0110-giac-2.js |
| formPaste | 7741 | 28 | — | 0110-giac-2.js |
| splitTop | 7771 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7782 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7825 | 9 | — | 0110-giac-2.js |
| hasX | 7840 | 1 | — | 0110-giac-2.js |
| r6 | 7841 | 1 | — | 0110-giac-2.js |
| eqVars | 7842 | 4 | — | 0110-giac-2.js |
| formGraphable | 7846 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7866 | 12 | — | 0110-giac-2.js |
| around | 7878 | 1 | — | 0110-giac-2.js |
| pairText | 7880 | 1 | — | 0110-giac-2.js |
| formGraph | 7881 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7965 | 11 | — | 0120-giac-3.js |
| plotSystem | 7977 | 15 | — | 0120-giac-3.js |
| matrixRows | 8003 | 15 | — | 0120-giac-3.js |
| graphRoute | 8018 | 39 | — | 0120-giac-3.js |
| graphOf | 8057 | 23 | — | 0120-giac-3.js |
| graphLabel | 8081 | 2 | — | 0120-giac-3.js |
| plottable | 8088 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8097 | 1 | — | 0120-giac-3.js |
| beforeClose | 8099 | 4 | — | 0120-giac-3.js |
| selectBox | 8105 | 17 | — | 0120-giac-3.js |
| firstPart | 8124 | 1 | — | 0120-giac-3.js |
| referenceParts | 8138 | 1 | — | 0120-giac-3.js |
| referenceText | 8139 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8140 | 1 | — | 0120-giac-3.js |
| lineRefs | 8142 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8143 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8170 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8192 | 1 | — | 0120-giac-3.js |
| asValue | 8195 | 1 | — | 0120-giac-3.js |
| refsPut | 8197 | 23 | — | 0120-giac-3.js |
| putAns | 8226 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8237 | 1 | — | 0120-giac-3.js |
| isOwnName | 8248 | 1 | — | 0120-giac-3.js |
| ansApart | 8249 | 1 | — | 0120-giac-3.js |
| ansFixed | 8250 | 12 | — | 0120-giac-3.js |
| ansNot | 8262 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8276 | 1 | — | 0120-giac-3.js |
| hasConstant | 8309 | 4 | — | 0120-giac-3.js |
| rowValue | 8314 | 9 | — | 0120-giac-3.js |
| wrapValue | 8328 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8331 | 7 | — | 0120-giac-3.js |
| roundHowText | 8339 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8345 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8351 | 1 | — | 0120-giac-3.js |
| sureZeros | 8356 | 5 | — | 0120-giac-3.js |
| farFrom | 8362 | 8 | — | 0120-giac-3.js |
| halfUlp | 8371 | 1 | — | 0120-giac-3.js |
| keptValue | 8379 | 11 | — | 0120-giac-3.js |
| applyUnc | 8392 | 1 | — | 0120-giac-3.js |
| settlePM | 8397 | 1 | — | 0120-giac-3.js |
| settleUnc | 8402 | 24 | — | 0120-giac-3.js |
| pmRight | 8443 | 1 | — | 0120-giac-3.js |
| lossKind | 8444 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8459 | 1 | — | 0120-giac-3.js |
| lossFound | 8463 | 18 | — | 0120-giac-3.js |
| settleLoss | 8483 | 35 | — | 0120-giac-3.js |
| lossPreview | 8520 | 6 | — | 0120-giac-3.js |
| decParts | 8528 | 1 | — | 0120-giac-3.js |
| sigDigits | 8530 | 1 | — | 0120-giac-3.js |
| roundSig | 8532 | 1 | — | 0120-giac-3.js |
| decAgree | 8534 | 1 | — | 0120-giac-3.js |
| curPrecision | 8536 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8540 | 1 | — | 0120-giac-3.js |
| ansBack | 8556 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8574 | 1 | — | 0120-giac-3.js |
| bigGet | 8580 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8583 | 1 | — | 0120-giac-3.js |
| bigTried | 8584 | 1 | — | 0120-giac-3.js |
| hpGet | 8585 | 1 | — | 0120-giac-3.js |
| selUnc | 8589 | 5 | — | 0120-giac-3.js |
| lineUsable | 8595 | 1 | — | 0120-giac-3.js |
| refApprox | 8597 | 7 | — | 0120-giac-3.js |
| refineRefs | 8608 | 36 | — | 0120-giac-3.js |
| askExact | 8654 | 8 | — | 0120-giac-3.js |
| askValue | 8662 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8678 | 23 | — | 0120-giac-3.js |
| knowSure | 8703 | 26 | — | 0120-giac-3.js |
| sureRefs | 8730 | 6 | — | 0120-giac-3.js |
| lineAgain | 8741 | 1 | — | 0120-giac-3.js |
| ungrouped | 8742 | 1 | — | 0120-giac-3.js |
| bigExact | 8743 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8784 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8796 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8802 | 4 | — | 0120-giac-3.js |
| insertResult | 8807 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8846 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8855 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8857 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8863 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8864 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8872 | 1 | — | 0120-giac-3.js |
| renderHistory | 8880 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8919 | 4 | — | 0120-giac-3.js |
| drawOlder | 8923 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8938 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8942 | 12 | — | 0120-giac-3.js |
| historyItem | 8955 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9018 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9044 | 16 | — | 0120-giac-3.js |
| oneItems | 9067 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9068 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9069 | 11 | — | 0120-giac-3.js |
| oneLines | 9080 | 14 | — | 0120-giac-3.js |
| edgeFade | 9096 | 6 | — | 0120-giac-3.js |
| fadeSel | 9106 | 1 | — | 0120-giac-3.js |
| fadesIn | 9107 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9120 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9132 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9163 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9215 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9216 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9224 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9259 | 1 | — | 0120-giac-3.js |
| historyMenu | 9260 | 93 | — | 0120-giac-3.js |
| functionOfX | 9356 | 8 | — | 0120-giac-3.js |
| outerParens | 9365 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9384 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9443 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9453 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9463 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9476 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9481 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9493 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9495 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9508 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9511 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9531 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9537 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9538 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9545 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9575 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9576 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9580 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9598 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9716 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9764 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9955 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10017 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10052 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10073 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11187 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11201 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11204 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11210 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11211 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11228 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11233 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11245 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11255 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11317 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11357 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11490 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11532 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11539 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11540 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11552 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11553 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11554 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11555 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11561 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11587 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11601 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11608 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11624 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11693 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11735 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11744 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11753 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11762 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11772 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11788 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11796 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11802 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11818 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11823 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11835 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11836 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11838 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11841 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11847 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11860 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11861 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11863 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11870 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11891 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11902 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11913 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11934 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11944 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11954 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11961 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11969 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11970 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12019 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12023 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12033 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12082 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12100 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12101 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12102 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12103 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12106 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12111 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12118 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12121 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12134 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12136 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12147 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12155 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12183 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12185 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12199 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12215 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12249 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12263 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12270 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12271 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12283 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12288 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12450 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12460 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12478 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12487 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12508 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12514 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12535 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12541 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12551 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12566 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12598 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12603 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12642 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12672 | 4 | — | 0150-a-line-of-the.js |
| layers | 12676 | 17 | — | 0150-a-line-of-the.js |
| panel | 12695 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12740 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12815 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12823 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12840 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12891 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12921 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12948 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12953 | 14 | — | 0160-examples.js |
| runStarter | 12967 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12977 | 1 | — | 0160-examples.js |
| useExample | 13119 | 4 | — | 0160-examples.js |
| openExamples | 13123 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13159 | 8 | — | 0170-catalogs.js |
| readCatalog | 13174 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13240 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13248 | 7 | — | 0170-catalogs.js |
| catName | 13296 | 1 | — | 0170-catalogs.js |
| openCatalog | 13466 | 67 | — | 0170-catalogs.js |
| localName | 13538 | 8 | — | 0170-catalogs.js |
| catalogRow | 13546 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13586 | 6 | — | 0170-catalogs.js |
| argSep | 13594 | 1 | — | 0170-catalogs.js |
| syntaxText | 13595 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13606 | 4 | — | 0170-catalogs.js |
| useItem | 13610 | 5 | — | 0170-catalogs.js |
| unitText | 13653 | 5 | — | 0170-catalogs.js |
| loadSugData | 13658 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13665 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13693 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13709 | 15 | — | 0170-catalogs.js |
| unitsIn | 13726 | 14 | — | 0170-catalogs.js |
| unitNote | 13740 | 1 | — | 0170-catalogs.js |
| conversionChips | 13778 | 13 | — | 0170-catalogs.js |
| nameChips | 13793 | 40 | — | 0170-catalogs.js |
| unitCategory | 13834 | 4 | — | 0170-catalogs.js |
| showSuggest | 13838 | 11 | — | 0170-catalogs.js |
| applySuggest | 13850 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13877 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13919 | 62 | — | 0170-catalogs.js |
| argContext | 13987 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14005 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14042 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14074 | 1 | — | 0180-plot.js |
| topParts | 14076 | 12 | — | 0180-plot.js |
| topEquals | 14089 | 9 | — | 0180-plot.js |
| polarText | 14099 | 1 | — | 0180-plot.js |
| lineItems | 14101 | 28 | — | 0180-plot.js |
| equal2dKey | 14133 | 1 | — | 0180-plot.js |
| equal2dFor | 14134 | 9 | — | 0180-plot.js |
| plotItems | 14143 | 7 | — | 0180-plot.js |
| itemDefines | 14153 | 1 | — | 0180-plot.js |
| boxKind | 14168 | 1 | — | 0180-plot.js |
| tRange | 14170 | 1 | — | 0180-plot.js |
| sampleCurve | 14172 | 28 | — | 0180-plot.js |
| marchCells | 14202 | 48 | — | 0180-plot.js |
| gridAxis | 14250 | 1 | — | 0180-plot.js |
| computeImplicit | 14252 | 50 | — | 0180-plot.js |
| implicitWindow | 14303 | 8 | — | 0180-plot.js |
| shownExpr | 14314 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14326 | 1 | — | 0190-sliders.js |
| fkLetters | 14329 | 4 | — | 0190-sliders.js |
| sliderLetters | 14333 | 10 | — | 0190-sliders.js |
| withSliders | 14344 | 4 | — | 0190-sliders.js |
| sliderOf | 14351 | 9 | — | 0190-sliders.js |
| sliderSet | 14360 | 5 | — | 0190-sliders.js |
| sliderValues | 14365 | 5 | — | 0190-sliders.js |
| sliderShown | 14370 | 1 | — | 0190-sliders.js |
| sliderBox | 14373 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14501 | 22 | — | 0190-sliders.js |
| sliderGif | 14525 | 39 | — | 0190-sliders.js |
| frameWithBand | 14565 | 12 | — | 0190-sliders.js |
| closedCurve | 14579 | 6 | — | 0190-sliders.js |
| selfCrossings | 14591 | 35 | — | 0190-sliders.js |
| crossesItself | 14626 | 40 | — | 0190-sliders.js |
| polarCover | 14675 | 42 | — | 0190-sliders.js |
| overlapShare | 14717 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14757 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14788 | 1 | — | 0190-sliders.js |
| curveValue | 14789 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14810 | 23 | — | 0190-sliders.js |
| computeCurves | 14833 | 12 | — | 0190-sliders.js |
| curvesBox | 14846 | 8 | — | 0190-sliders.js |
| drawCurves | 14854 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14874 | 10 | — | 0190-sliders.js |
| openPlot | 14884 | 213 | — | 0190-sliders.js |
| openPlotWith | 15105 | 30 | — | 0190-sliders.js |
| askEngine | 15140 | 4 | — | 0190-sliders.js |
| askNumber | 15149 | 4 | — | 0190-sliders.js |
| askText | 15155 | 1 | — | 0190-sliders.js |
| withoutC | 15159 | 8 | — | 0190-sliders.js |
| applyPending | 15168 | 45 | — | 0190-sliders.js |
| compute | 15213 | 98 | — | 0190-sliders.js |
| autoView | 15311 | 50 | — | 0190-sliders.js |
| ctlRoom | 15362 | 4 | — | 0190-sliders.js |
| withoutRoom | 15367 | 5 | — | 0190-sliders.js |
| gifRoom | 15373 | 5 | — | 0190-sliders.js |
| niceStep | 15378 | 6 | — | 0190-sliders.js |
| fmt | 15385 | 7 | — | 0190-sliders.js |
| gridValues | 15394 | 8 | — | 0190-sliders.js |
| viewOk | 15403 | 4 | — | 0190-sliders.js |
| draw | 15407 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15518 | 27 | — | 0190-sliders.js |
| shortValue | 15547 | 10 | — | 0190-sliders.js |
| zoom | 15557 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15588 | 134 | — | 0190-sliders.js |
| showPoint | 15722 | 22 | — | 0190-sliders.js |
| setItems | 15745 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15777 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15825 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15826 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15831 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15847 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15851 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15852 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15867 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15896 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15910 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15935 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15997 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16002 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16009 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16021 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16035 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16041 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16050 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16076 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16094 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16118 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16130 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16139 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16142 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16144 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16152 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16172 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16195 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16203 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16205 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16219 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16245 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16247 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16253 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16277 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16297 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16320 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16326 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16333 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16355 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16386 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16392 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16402 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16434 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16454 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16456 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16466 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16484 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16492 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16499 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16516 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16528 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16541 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16543 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16548 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16554 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16555 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16557 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16558 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16565 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16575 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16583 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16635 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16656 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16661 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16669 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16684 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16716 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16785 | 65 | — | 0230-area.js |
| syncAreaBox | 16851 | 8 | — | 0230-area.js |
| setAreaOpen | 16861 | 11 | — | 0230-area.js |
| revToggled | 16874 | 11 | — | 0230-area.js |
| revFailed | 16893 | 6 | — | 0230-area.js |
| revLit | 16899 | 1 | — | 0230-area.js |
| revTo3d | 16900 | 25 | — | 0230-area.js |
| revHint | 16927 | 13 | — | 0230-area.js |
| revReady | 16942 | 7 | — | 0230-area.js |
| buildShapes | 16953 | 27 | — | 0230-area.js |
| buildShapes2d | 16980 | 1 | — | 0230-area.js |
| drawShape2d | 16983 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16995 | 23 | — | 0230-area.js |
| areaG | 17018 | 1 | — | 0230-area.js |
| areaTyped | 17022 | 1 | — | 0230-area.js |
| areaPairChanged | 17023 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17095 | 16 | — | 0230-area.js |
| findCrossings | 17115 | 44 | — | 0230-area.js |
| crossingsOver | 17162 | 12 | — | 0230-area.js |
| short | 17175 | 1 | — | 0230-area.js |
| splitRoots | 17177 | 8 | — | 0230-area.js |
| computeArea | 17188 | 12 | — | 0230-area.js |
| areaNotDrawn | 17201 | 10 | — | 0230-area.js |
| areaKey | 17212 | 4 | — | 0230-area.js |
| showAreaMode | 17216 | 7 | — | 0230-area.js |
| setAreaMode | 17223 | 11 | — | 0230-area.js |
| revealArea | 17235 | 9 | — | 0230-area.js |
| computeAreaOnly | 17245 | 95 | — | 0230-area.js |
| seriesY | 17342 | 11 | — | 0230-area.js |
| drawArea | 17353 | 88 | — | 0230-area.js |
| fmtK | 17442 | 5 | — | 0230-area.js |
| revState | 17448 | 4 | — | 0230-area.js |
| revUndoable | 17452 | 12 | — | 0230-area.js |
| revRestore | 17464 | 7 | — | 0230-area.js |
| revOpen | 17472 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17491 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17492 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17494 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17499 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17511 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17514 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17527 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17542 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17591 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17598 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17605 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17616 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17639 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17660 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17674 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17684 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17688 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17743 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17745 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17891 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17918 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18009 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18155 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18187 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18200 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18216 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18217 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18219 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18231 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18244 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18251 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18255 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18266 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18472 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18489 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18655 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18673 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18676 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18700 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18720 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18727 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18752 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18765 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18831 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18944 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18979 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18992 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19022 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19044 | 1 | — | 0260-volume.js |
| shapeTo3d | 19046 | 7 | — | 0260-volume.js |
| buildVolume3d | 19053 | 146 | — | 0260-volume.js |
| volumeAuto | 19201 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19213 | 7 | — | 0260-volume.js |
| drawSphere | 19222 | 26 | — | 0260-volume.js |
| clearVolume | 19249 | 8 | — | 0260-volume.js |
| setVolumeShade | 19259 | 15 | — | 0260-volume.js |
| solidNow | 19282 | 7 | — | 0260-volume.js |
| showSolidValues | 19289 | 17 | — | 0260-volume.js |
| solidRefresh | 19307 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19312 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19319 | 30 | — | 0260-volume.js |
| volumeSetup | 19350 | 10 | — | 0260-volume.js |
| realRegion | 19370 | 10 | — | 0260-volume.js |
| findRealRegion | 19380 | 58 | — | 0260-volume.js |
| signChanges | 19439 | 9 | — | 0260-volume.js |
| polar | 19448 | 1 | — | 0260-volume.js |
| regionExpr | 19451 | 6 | — | 0260-volume.js |
| regionNumeric | 19459 | 10 | — | 0260-volume.js |
| regionDigits | 19470 | 1 | — | 0260-volume.js |
| regionExact | 19476 | 1 | — | 0260-volume.js |
| regionIntegral | 19479 | 8 | — | 0260-volume.js |
| aboutValue | 19488 | 1 | — | 0260-volume.js |
| computeVolume | 19491 | 32 | — | 0260-volume.js |
| encOffer | 19526 | 9 | — | 0260-volume.js |
| computeSurface | 19537 | 71 | — | 0260-volume.js |
| encD | 19631 | 1 | — | 0260-volume.js |
| encGrid | 19633 | 5 | — | 0260-volume.js |
| encParts | 19639 | 22 | — | 0260-volume.js |
| encEdge | 19663 | 14 | — | 0260-volume.js |
| nearSimples | 19678 | 12 | — | 0260-volume.js |
| nearSimple | 19690 | 1 | — | 0260-volume.js |
| shiftSq | 19692 | 1 | — | 0260-volume.js |
| encValues | 19694 | 1 | — | 0260-volume.js |
| encRound | 19696 | 39 | — | 0260-volume.js |
| encRect | 19737 | 33 | — | 0260-volume.js |
| encSum | 19772 | 28 | — | 0260-volume.js |
| encNumeric | 19802 | 6 | — | 0260-volume.js |
| encText | 19809 | 12 | — | 0260-volume.js |
| encExpr | 19823 | 13 | — | 0260-volume.js |
| encIntegral | 19838 | 20 | — | 0260-volume.js |
| encRegion | 19861 | 34 | — | 0260-volume.js |
| computeEnclosed | 19896 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19986 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19987 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20000 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20012 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20033 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20035 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20135 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20208 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20225 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20225 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20227 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20235 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20250 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20258 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20264 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20299 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20309 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20321 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20405 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20411 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20420 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20501 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20510 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20535 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20566 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20632 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20652 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20665 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20676 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20677 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20741 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20742 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20742 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20743 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20744 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20745 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20746 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20783 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20797 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20798 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20804 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20828 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20837 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20872 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20879 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20882 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20889 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20907 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20914 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20942 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20948 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20949 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21139 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21152 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21202 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21210 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21226 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21260 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21278 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21279 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21286 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21292 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21304 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21309 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21324 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21343 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21364 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21414 | 10 | — | 0290-3d-plot-1.js |
| labText | 21425 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21428 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21429 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21440 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21455 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21460 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21479 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21494 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21523 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21525 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21527 | 1 | — | 0290-3d-plot-1.js |
| digits | 21529 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21539 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21543 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21550 | 29 | — | 0290-3d-plot-1.js |
| digText | 21580 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21589 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21591 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21593 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21597 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21609 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21689 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21698 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21714 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21721 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21894 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21921 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21950 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21971 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21983 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21996 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22009 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22067 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22070 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22099 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22177 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22208 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22249 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22294 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22301 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22307 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22316 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22321 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22327 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22328 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22329 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22333 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22334 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22335 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22343 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22395 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22419 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22476 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22506 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22539 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22563 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22570 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22629 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22636 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22847 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22866 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22909 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22912 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22913 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22915 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22919 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22925 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23040 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23089 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23109 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23244 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23257 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23314 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23435 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23600 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23643 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23844 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23865 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23867 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23878 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23897 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23928 | 1 | — | 0310-3d-plot-3.js |
| pp | 23930 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23933 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23940 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23950 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23957 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23995 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24035 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24043 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24050 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24080 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24082 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24089 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24106 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24120 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24195 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24310 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24380 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24409 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24462 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24487 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24546 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24558 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24810 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24814 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25601 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25614 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25635 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25666 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25886 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25889 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25899 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25901 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25904 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25905 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25911 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25922 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25923 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25936 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25969 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25983 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26003 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26026 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26050 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26070 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26087 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26092 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26098 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26112 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26113 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26130 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26156 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26170 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26194 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26207 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26234 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26778 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26784 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26788 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26789 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26790 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26796 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26815 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26873 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26877 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26883 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26891 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26904 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27109 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27166 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27169 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27172 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27173 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27174 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27200 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27207 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27219 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27228 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27248 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27271 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27277 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27281 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27300 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27338 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27382 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27416 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27418 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27419 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27425 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27427 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27439 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27452 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27464 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27475 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27494 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27507 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27529 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27536 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27548 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27553 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27598 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27626 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27641 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27689 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27937 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27962 | 14 | — | 0380-user-definitions.js |
| noteNames | 27977 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27996 | 8 | — | 0380-user-definitions.js |
| noArgument | 28005 | 1 | — | 0380-user-definitions.js |
| savedForm | 28007 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28012 | 30 | — | 0380-user-definitions.js |
| renameDef | 28046 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28057 | 5 | — | 0380-user-definitions.js |
| defsNow | 28095 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28101 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28117 | 1 | — | 0380-user-definitions.js |
| openDefs | 28118 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28273 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28281 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28300 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28328 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28338 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28339 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28348 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28359 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28369 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28413 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28434 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28446 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28459 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28472 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28473 | 28 | — | 0400-history-search-selection.js |
| selKey | 28506 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28507 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28531 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28556 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28564 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28593 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28600 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28614 | 15 | — | 0400-history-search-selection.js |
| selMore | 28629 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28702 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28707 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28719 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28720 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28736 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28745 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28775 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28789 | 7 | — | 0410-memory-keys.js |
| showMemory | 28796 | 11 | — | 0410-memory-keys.js |
| memOp | 28813 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28832 | 1 | — | 0410-memory-keys.js |
| memRecall | 28841 | 3 | — | 0410-memory-keys.js |
| memAdd | 28846 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28916 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28930 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28947 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28952 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28969 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28979 | 5 | — | 0420-what-is-new.js |
| CARDS | 28986 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28994 | 5 | — | 0420-what-is-new.js |
| closeNews | 29001 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29002 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29046 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29069 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29073 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29084 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29086 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29114 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29128 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29133 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29142 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29192 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29194 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29210 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29220 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29230 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29238 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29240 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29261 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29283 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29301 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29310 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29327 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29330 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29336 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29345 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29355 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29366 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29395 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29402 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29423 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29424 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29438 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29444 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29450 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29465 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29569 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29576 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29604 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29610 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29619 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29626 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29633 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29639 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29644 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29649 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29650 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29651 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29660 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29665 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29676 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29683 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29707 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29710 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29727 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29758 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29768 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29773 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29776 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29779 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29783 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29794 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29813 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30035 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30052 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30054 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30062 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30066 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30073 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30082 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30089 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30096 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30119 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30120 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30124 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30136 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30150 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30212 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30245 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30332 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30345 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30382 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30384 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30386 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30389 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30396 | 1 | — | 0440-everyday-calculations.js |
| grown | 30399 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30401 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30480 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30482 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30521 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30552 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30570 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30574 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30633 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30643 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30653 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30751 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30825 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30874 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30951 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30995 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31005 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31065 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31074 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31101 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31102 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31148 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31163 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31167 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31173 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31179 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31226 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31242 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31244 | 5 | — | 0460-statistics-1.js |
| statNum | 31250 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31265 | 5 | — | 0460-statistics-1.js |
| statVal | 31274 | 4 | — | 0460-statistics-1.js |
| statPlain | 31286 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31297 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31309 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31321 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31334 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31341 | 4 | — | 0460-statistics-1.js |
| statMedian | 31351 | 1 | — | 0460-statistics-1.js |
| statSum | 31355 | 5 | — | 0460-statistics-1.js |
| statOne | 31361 | 17 | — | 0460-statistics-1.js |
| allSame | 31381 | 1 | — | 0460-statistics-1.js |
| statLine | 31384 | 17 | — | 0460-statistics-1.js |
| statR2 | 31403 | 10 | — | 0460-statistics-1.js |
| statModels | 31414 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31531 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31545 | 1 | — | 0460-statistics-1.js |
| notePut | 31546 | 1 | — | 0460-statistics-1.js |
| noteSum | 31547 | 1 | — | 0460-statistics-1.js |
| cellPut | 31550 | 1 | — | 0460-statistics-1.js |
| cellSum | 31551 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31552 | 21 | — | 0460-statistics-1.js |
| slipKey | 31601 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31603 | 155 | — | 0460-statistics-1.js |
| importDecode | 31775 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31793 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31814 | 7 | — | 0460-statistics-1.js |
| importParse | 31822 | 33 | — | 0460-statistics-1.js |
| importFailText | 31855 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31869 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31884 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31960 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31984 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31990 | 2 | — | 0460-statistics-1.js |
| noteWord | 31994 | 1 | — | 0460-statistics-1.js |
| noteUses | 31996 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32010 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32700 | 9 | — | 0470-statistics-2.js |
| DISTS | 32710 | 7 | — | 0470-statistics-2.js |
| distCheck | 32719 | 7 | — | 0470-statistics-2.js |
| distPdf | 32727 | 14 | — | 0470-statistics-2.js |
| distMoments | 32762 | 7 | — | 0470-statistics-2.js |
| distRange | 32769 | 8 | — | 0470-statistics-2.js |
| distExpr | 32783 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32798 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32818 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32861 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32889 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32905 | 8 | — | 0470-statistics-2.js |
| tickNum | 32913 | 1 | — | 0470-statistics-2.js |
| binStep | 32917 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32928 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32930 | 1 | — | 0470-statistics-2.js |
| statsNow | 32936 | 1 | — | 0470-statistics-2.js |
| statsWith | 32943 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32955 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32978 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32992 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33746 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33752 | 5 | — | 0470-statistics-2.js |
| unitKind | 33770 | 1 | — | 0470-statistics-2.js |
| convUnits | 33773 | 1 | — | 0470-statistics-2.js |
| unitShort | 33775 | 1 | — | 0470-statistics-2.js |
| unitName | 33777 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33779 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33780 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33782 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33784 | 4 | — | 0470-statistics-2.js |
| plainText | 33794 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33796 | 6 | — | 0470-statistics-2.js |
| currencySign | 33803 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33810 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33816 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33818 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33821 | 1 | — | 0470-statistics-2.js |
| unitParts | 33823 | 13 | — | 0470-statistics-2.js |
| unitWords | 33837 | 1 | — | 0470-statistics-2.js |
| unitFind | 33839 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33861 | 33 | — | 0470-statistics-2.js |
| openConverter | 33896 | 5 | — | 0470-statistics-2.js |
| convertPane | 33908 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33915 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34377 | 6 | — | 0480-tools-1.js |
| toolTexts | 34388 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34401 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34410 | 4 | — | 0480-tools-1.js |
| toolMoment | 34419 | 1 | — | 0480-tools-1.js |
| toolCopy | 34420 | 1 | — | 0480-tools-1.js |
| toolKeep | 34421 | 1 | — | 0480-tools-1.js |
| toolMemo | 34423 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34424 | 1 | — | 0480-tools-1.js |
| itApi | 34425 | 8 | — | 0480-tools-1.js |
| loadCAD | 34434 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34440 | 4 | — | 0480-tools-1.js |
| cadApi | 34444 | 12 | — | 0480-tools-1.js |
| openCAD | 34456 | 4 | — | 0480-tools-1.js |
| pickCad | 34462 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34487 | 8 | — | 0480-tools-1.js |
| cadArrived | 34495 | 26 | — | 0480-tools-1.js |
| loadAR | 34522 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34525 | 4 | — | 0480-tools-1.js |
| arApi | 34531 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34538 | 3 | — | 0480-tools-1.js |
| loadTech | 34544 | 4 | — | 0480-tools-1.js |
| jsonOf | 34548 | 1 | — | 0480-tools-1.js |
| techApi | 34549 | 23 | — | 0480-tools-1.js |
| openTech | 34572 | 3 | — | 0480-tools-1.js |
| openToolLine | 34576 | 1 | — | 0480-tools-1.js |
| itKindOf | 34581 | 17 | — | 0480-tools-1.js |
| itWork | 34598 | 4 | — | 0480-tools-1.js |
| itPreview | 34603 | 8 | — | 0480-tools-1.js |
| itCommit | 34612 | 13 | — | 0480-tools-1.js |
| updateItBand | 34628 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34644 | 3 | — | 0480-tools-1.js |
| useTool | 34647 | 11 | — | 0480-tools-1.js |
| toolRow | 34658 | 5 | — | 0480-tools-1.js |
| openTools | 34663 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34730 | 2 | — | 0480-tools-1.js |
| PV | 34733 | 23 | — | 0480-tools-1.js |
| PHYS | 34758 | 146 | — | 0480-tools-1.js |
| typedSig | 34906 | 8 | — | 0480-tools-1.js |
| sigRound | 34918 | 17 | — | 0480-tools-1.js |
| unitShow | 34936 | 1 | — | 0480-tools-1.js |
| supNum | 34937 | 1 | — | 0480-tools-1.js |
| unitDim | 34940 | 8 | — | 0480-tools-1.js |
| closedExpr | 34951 | 1 | — | 0480-tools-1.js |
| physValue | 34952 | 16 | — | 0480-tools-1.js |
| physParse | 34969 | 6 | — | 0480-tools-1.js |
| physAsk | 34988 | 1 | — | 0480-tools-1.js |
| physGate | 34990 | 21 | — | 0480-tools-1.js |
| physSolve | 35011 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35063 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35260 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35261 | 1 | — | 0480-tools-1.js |
| prRng | 35264 | 5 | — | 0480-tools-1.js |
| prGcd | 35269 | 1 | — | 0480-tools-1.js |
| prQ | 35270 | 1 | — | 0480-tools-1.js |
| prQtext | 35271 | 1 | — | 0480-tools-1.js |
| prPoly | 35274 | 9 | — | 0480-tools-1.js |
| prMake | 35284 | 75 | — | 0480-tools-1.js |
| prSteps | 35360 | 1 | — | 0480-tools-1.js |
| prAsk | 35361 | 6 | — | 0480-tools-1.js |
| prAnswer | 35368 | 8 | — | 0480-tools-1.js |
| prParts | 35377 | 7 | — | 0480-tools-1.js |
| prJudge | 35385 | 23 | — | 0480-tools-1.js |
| prHint | 35409 | 11 | — | 0480-tools-1.js |
| prRedo | 35420 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35421 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35422 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35426 | 2 | — | 0480-tools-1.js |
| prIsIT | 35428 | 1 | — | 0480-tools-1.js |
| prSub | 35429 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35430 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35431 | 76 | — | 0480-tools-1.js |
| prAskIT | 35507 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35533 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35545 | 18 | — | 0480-tools-1.js |
| prHintIT | 35564 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35592 | 32 | — | 0480-tools-1.js |
| itGoName | 35740 | 6 | — | 0490-tools-2.js |
| itGo | 35746 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35751 | 23 | — | 0490-tools-2.js |
| openITIndex | 35774 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35788 | 13 | — | 0490-tools-2.js |
| prPrint | 35801 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35811 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35921 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36005 | 1 | — | 0490-tools-2.js |
| cardOf | 36014 | 1 | — | 0490-tools-2.js |
| levelName | 36015 | 1 | — | 0490-tools-2.js |
| openLearn | 36016 | 31 | — | 0490-tools-2.js |
| cardGraph | 36048 | 37 | — | 0490-tools-2.js |
| cardExample | 36089 | 18 | — | 0490-tools-2.js |
| cardSection | 36107 | 1 | — | 0490-tools-2.js |
| symLearned | 36124 | 1 | — | 0490-tools-2.js |
| symDictInto | 36125 | 25 | — | 0490-tools-2.js |
| symExample | 36154 | 7 | — | 0490-tools-2.js |
| symSlider | 36162 | 28 | — | 0490-tools-2.js |
| openSymCard | 36191 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36218 | 33 | — | 0490-tools-2.js |
| openCard | 36252 | 34 | — | 0490-tools-2.js |
| autoArgs | 36287 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36288 | 27 | — | 0490-tools-2.js |
| keyWhere | 36319 | 8 | — | 0490-tools-2.js |
| howShown | 36327 | 1 | — | 0490-tools-2.js |
| howGo | 36328 | 1 | — | 0490-tools-2.js |
| howRow | 36329 | 9 | — | 0490-tools-2.js |
| cardForLine | 36339 | 24 | — | 0490-tools-2.js |
| cardKeys | 36364 | 1 | — | 0490-tools-2.js |
| cardHow | 36369 | 7 | — | 0490-tools-2.js |
| lsE | 36377 | 1 | — | 0490-tools-2.js |
| lsS | 36378 | 1 | — | 0490-tools-2.js |
| ownText | 36380 | 1 | — | 0490-tools-2.js |
| lessonFill | 36391 | 10 | — | 0490-tools-2.js |
| prHow | 36403 | 1 | — | 0490-tools-2.js |
| unitSheet | 36406 | 10 | — | 0490-tools-2.js |
| newestLine | 36419 | 1 | — | 0490-tools-2.js |
| openToolId | 36420 | 1 | — | 0490-tools-2.js |
| open3dTry | 36421 | 7 | — | 0490-tools-2.js |
| needLine | 36428 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36429 | 36 | — | 0490-tools-2.js |
| openAppCard | 36465 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36484 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36489 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36497 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36509 | 8 | — | 0500-lists.js |
| openLists | 36517 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36541 | 2 | — | 0510-result-actions.js |
| copyActs | 36543 | 1 | — | 0510-result-actions.js |
| valueSheet | 36544 | 6 | — | 0510-result-actions.js |
| resultSheet | 36558 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36571 | 7 | — | 0510-result-actions.js |
| keepResult | 36586 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36596 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36772 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36980 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37022 | 1 | — | 0520-settings.js |
| updateChips | 37023 | 12 | — | 0520-settings.js |
| fitBar | 37043 | 6 | — | 0520-settings.js |
| fitEntry | 37068 | 27 | — | 0520-settings.js |
| fieldInSight | 37097 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37107 | 10 | — | 0520-settings.js |
| precisionOther | 37118 | 6 | — | 0520-settings.js |
| cycle | 37124 | 7 | — | 0520-settings.js |
| quickNow | 37135 | 1 | — | 0520-settings.js |
| quickSheet | 37136 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37158 | 6 | — | 0520-settings.js |
| saveSettings | 37169 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37187 | 5 | — | 0530-about.js |
| shareApp | 37193 | 6 | — | 0530-about.js |
| sendFeedback | 37201 | 9 | — | 0530-about.js |
| openAbout | 37210 | 53 | — | 0530-about.js |
| loadLicenses | 37264 | 10 | — | 0530-about.js |
| openLicenses | 37274 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37303 | 1 | — | 0540-pro.js |
| proPrompt | 37309 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37346 | 5 | — | 0540-pro.js |
| openTerms | 37354 | 1 | — | 0540-pro.js |
| cautionLine | 37360 | 4 | — | 0540-pro.js |
| joinSentences | 37365 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37370 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37382 | 1 | — | 0540-pro.js |
| PRO_LINE | 37384 | 24 | — | 0540-pro.js |
| PRO_INFO | 37409 | 32 | — | 0540-pro.js |
| proFeatures | 37445 | 7 | — | 0540-pro.js |
| proIco | 37475 | 6 | — | 0540-pro.js |
| freeFeatures | 37482 | 6 | — | 0540-pro.js |
| openPro | 37488 | 7 | — | 0540-pro.js |
| proStrip | 37499 | 18 | — | 0540-pro.js |
| fillPro | 37517 | 78 | — | 0540-pro.js |
| buyPro | 37595 | 4 | — | 0540-pro.js |
| restorePro | 37599 | 5 | — | 0540-pro.js |
| proChanged | 37605 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37621 | 30 | — | 0550-export.js |
| plainNumber | 37656 | 4 | — | 0550-export.js |
| clearHistImport | 37668 | 4 | histImport | 0550-export.js |
| importHistory | 37672 | 6 | histImport | 0550-export.js |
| csvContext | 37693 | 6 | — | 0550-export.js |
| readContext | 37699 | 13 | — | 0550-export.js |
| mapSnapshot | 37712 | 1 | — | 0550-export.js |
| fitFormOk | 37717 | 1 | — | 0550-export.js |
| histArith | 37718 | 1 | — | 0550-export.js |
| histValueOk | 37719 | 1 | — | 0550-export.js |
| saysExact | 37722 | 1 | — | 0550-export.js |
| keptValueOk | 37723 | 1 | — | 0550-export.js |
| histDec | 37731 | 1 | — | 0550-export.js |
| histKindCell | 37739 | 1 | — | 0550-export.js |
| histValueCell | 37747 | 1 | — | 0550-export.js |
| histSolFits | 37750 | 9 | — | 0550-export.js |
| histValueFits | 37762 | 21 | — | 0550-export.js |
| histToolFromFile | 37787 | 15 | — | 0550-export.js |
| exprForm | 37806 | 1 | — | 0550-export.js |
| histKeyExpr | 37807 | 1 | — | 0550-export.js |
| histFromComma | 37809 | 7 | — | 0550-export.js |
| histFromFile | 37820 | 6 | — | 0550-export.js |
| histExprFromFile | 37829 | 4 | — | 0550-export.js |
| histMinute | 37835 | 1 | — | 0550-export.js |
| histFileSame | 37848 | 23 | — | 0550-export.js |
| histAnswerKey | 37874 | 6 | — | 0550-export.js |
| histSameLine | 37883 | 2 | — | 0550-export.js |
| renumberRead | 37889 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37904 | 6 | — | 0550-export.js |
| parseHistoryFile | 37911 | 98 | — | 0550-export.js |
| histCsvKey | 38034 | 1 | — | 0550-export.js |
| readHistoryFile | 38043 | 85 | histPinned | 0550-export.js |
| historyFileText | 38132 | 1 | — | 0550-export.js |
| exportHistory | 38135 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38159 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38164 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38172 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38182 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38188 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38197 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38215 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38245 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38268 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38280 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38291 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38329 | 7 | — | 0570-back-pause.js |
| resetKeys | 38340 | 5 | — | 0570-back-pause.js |
| resetSheet | 38345 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38370 | 12 | — | 0570-back-pause.js |
| undoReady | 38384 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38388 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38390 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38393 | 7 | — | 0570-back-pause.js |
| resetAll | 38400 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38430 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38439 | 23 | — | 0570-back-pause.js |
| defsOf | 38462 | 1 | — | 0570-back-pause.js |
| namesGone | 38464 | 10 | — | 0570-back-pause.js |
| putBackLater | 38477 | 7 | — | 0570-back-pause.js |
| lostSheet | 38486 | 10 | — | 0570-back-pause.js |
| resetUndo | 38496 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38557 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38566 | 4 | — | 0570-back-pause.js |
| plainObj | 38570 | 1 | — | 0570-back-pause.js |
| keptInner | 38572 | 1 | — | 0570-back-pause.js |
| nameOk | 38574 | 1 | — | 0570-back-pause.js |
| textOk | 38575 | 1 | — | 0570-back-pause.js |
| defVarOk | 38576 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38577 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38580 | 2 | — | 0570-back-pause.js |
| backupValue | 38583 | 57 | — | 0570-back-pause.js |
| backupCheck | 38643 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38692 | 4 | — | 0570-back-pause.js |
| utf8Size | 38717 | 10 | — | 0570-back-pause.js |
| megabytes | 38727 | 1 | — | 0570-back-pause.js |
| groupedInt | 38728 | 1 | — | 0570-back-pause.js |
| backupOver | 38730 | 35 | — | 0570-back-pause.js |
| backupData | 38766 | 24 | — | 0570-back-pause.js |
| backupExport | 38790 | 31 | — | 0570-back-pause.js |
| backupSaved | 38822 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38836 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38854 | 13 | — | 0570-back-pause.js |
| backupArrived | 38868 | 7 | — | 0570-back-pause.js |
| backupSheet | 38876 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38906 | 1 | — | 0570-back-pause.js |
| defineEach | 38908 | 13 | — | 0570-back-pause.js |
| backupApply | 38921 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38972 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38973 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39006 | 3 | — | 0580-boot.js |
| activeSkin | 39009 | 1 | — | 0580-boot.js |
| skinFace | 39011 | 6 | — | 0580-boot.js |
| openSettingAt | 39018 | 8 | — | 0580-boot.js |
| openThemes | 39027 | 5 | — | 0580-boot.js |
| closeSkinTip | 39037 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39038 | 21 | skinTip | 0580-boot.js |
| tellBars | 39062 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39072 | 7 | — | 0580-boot.js |
| addKeyHint | 39080 | 4 | — | 0580-boot.js |
| syncKeyHints | 39084 | 6 | — | 0580-boot.js |
| fitKeyHints | 39092 | 13 | — | 0580-boot.js |
| applyTheme | 39106 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39137 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39162 | 19 | — | 0580-boot.js |
| chooseLanguage | 39184 | 5 | — | 0580-boot.js |
| langAutoLabel | 39190 | 5 | — | 0580-boot.js |
| langAutoNote | 39195 | 1 | — | 0580-boot.js |
| setLanguage | 39196 | 25 | — | 0580-boot.js |
| laterScript | 39249 | 19 | — | 0580-boot.js |
| holdTaps | 39269 | 14 | — | 0580-boot.js |
| readKatex | 39284 | 13 | — | 0580-boot.js |
| afterStart | 39298 | 1 | — | 0580-boot.js |
| boot | 39299 | 33 | — | 0580-boot.js |
| startEngine | 39332 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39377 | 8 | — | 0580-boot.js |
