# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,206、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24741 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32866 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31903 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26161 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5745 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33780 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24485 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27615 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29713 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14810 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36634 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18187 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26830 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23570 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9714 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20876 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34926 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22563 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21648 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18410 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12229 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23362 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31499 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28044 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18974 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34622 | 146 | tools | 0480-tools-1.js |
| revShells | 17666 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17930 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5046 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15514 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12399 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11456 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28225 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8829 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28338 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31775 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13560 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38827 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5674 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5674 | 3 | 2 | commit, commitWork |
| skinTip | 38892 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3593 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5674 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12888 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13560 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37525 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38135 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3593 | 11 | 1 | startEngine |
| ansNos | 1712 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2372 | 6 | 1 | applyDualKeys |
| keysFolded | 2416 | 6 | 1 | foldKeys |
| rpnKeys | 2327 | 5 | 1 | buildKeypad |
| histTouching | 1895 | 4 | 1 | histTouchEnd |
| digitsSeen | 29135 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37039 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3593 | 2 | 1 | exprChanged |
| busyTimer | 5674 | 2 | 1 | commitWork |
| flashTimer | 6038 | 2 | 1 | flashRecorded |
| iRad | 15925 | 2 | 1 | computeCurveSolid |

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
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| ungroupDots | 1049 | 5 | — | 0050-number-format.js |
| unApart | 1057 | 1 | — | 0050-number-format.js |
| toInternal | 1058 | 12 | — | 0050-number-format.js |
| basedPoint | 1071 | 1 | — | 0050-number-format.js |
| toDisplay | 1076 | 1 | — | 0050-number-format.js |
| answerDisplay | 1078 | 1 | — | 0050-number-format.js |
| withSigns | 1079 | 7 | — | 0050-number-format.js |
| displayed | 1086 | 8 | — | 0050-number-format.js |
| mathSource | 1111 | 13 | — | 0050-number-format.js |
| commaMath | 1125 | 17 | — | 0050-number-format.js |
| decSign | 1143 | 1 | — | 0050-number-format.js |
| digitSpaces | 1155 | 27 | — | 0050-number-format.js |
| groupedRun | 1185 | 11 | — | 0050-number-format.js |
| barsProblem | 1199 | 5 | — | 0050-number-format.js |
| formatProblem | 1205 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1255 | 8 | — | 0060-pro.js |
| proOffered | 1263 | 1 | — | 0060-pro.js |
| hasPro | 1264 | 1 | — | 0060-pro.js |
| proGate | 1335 | 6 | — | 0060-pro.js |
| maxPrecision | 1341 | 1 | — | 0060-pro.js |
| try3dLeft | 1351 | 4 | — | 0060-pro.js |
| can3d | 1355 | 1 | — | 0060-pro.js |
| may3d | 1357 | 1 | — | 0060-pro.js |
| open3dOk | 1359 | 6 | — | 0060-pro.js |
| startTry3d | 1365 | 6 | — | 0060-pro.js |
| endTry3d | 1372 | 7 | — | 0060-pro.js |
| showTry3d | 1379 | 1 | — | 0060-pro.js |
| trycadLeft | 1384 | 1 | — | 0060-pro.js |
| trycadMark | 1388 | 1 | — | 0060-pro.js |
| trycadWasOn | 1389 | 1 | — | 0060-pro.js |
| cadOk | 1390 | 12 | — | 0060-pro.js |
| endTrycad | 1402 | 6 | — | 0060-pro.js |
| left3d | 1410 | 6 | — | 0060-pro.js |
| reviewApi | 1440 | 4 | — | 0060-pro.js |
| reviewRec | 1444 | 1 | — | 0060-pro.js |
| installTime | 1452 | 6 | — | 0060-pro.js |
| reviewWhy | 1459 | 22 | — | 0060-pro.js |
| reviewMoment | 1482 | 6 | — | 0060-pro.js |
| askReview | 1488 | 6 | — | 0060-pro.js |
| reviewNote | 1494 | 1 | — | 0060-pro.js |
| noteUse | 1500 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1505 | 9 | — | 0060-pro.js |
| reviewDone | 1515 | 7 | — | 0060-pro.js |
| decimalsOnly | 1529 | 1 | — | 0060-pro.js |
| withFraction | 1531 | 1 | — | 0060-pro.js |
| optsFor | 1532 | 4 | — | 0060-pro.js |
| addNotes | 1539 | 4 | — | 0060-pro.js |
| exactBeside | 1546 | 4 | — | 0060-pro.js |
| plainerForms | 1550 | 18 | — | 0060-pro.js |
| engineOpts | 1568 | 7 | — | 0060-pro.js |
| timeLimit | 1599 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1617 | 14 | — | 0070-history.js |
| histLineCheck | 1659 | 16 | — | 0070-history.js |
| validAnsNo | 1675 | 1 | — | 0070-history.js |
| histNoOf | 1693 | 1 | — | 0070-history.js |
| numberLines | 1696 | 6 | histNo | 0070-history.js |
| ansSkip | 1711 | 1 | — | 0070-history.js |
| setAnsNos | 1720 | 4 | ansNos | 0070-history.js |
| ansOf | 1726 | 13 | — | 0070-history.js |
| ansFollowHistory | 1741 | 9 | — | 0070-history.js |
| ansOfNow | 1751 | 7 | — | 0070-history.js |
| keepAsAns | 1760 | 15 | — | 0070-history.js |
| ansAgain | 1775 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1798 | 6 | — | 0070-history.js |
| ansNowAt | 1805 | 6 | — | 0070-history.js |
| toAsk | 1826 | 1 | — | 0070-history.js |
| askUses | 1827 | 16 | — | 0070-history.js |
| saveHistoryNow | 1844 | 1 | — | 0070-history.js |
| trimHistory | 1847 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1906 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1912 | 1 | — | 0080-elements-1.js |
| histUser | 1913 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1914 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1940 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1955 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1966 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1988 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1994 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2013 | 1 | — | 0080-elements-1.js |
| pinchApply | 2016 | 9 | — | 0080-elements-1.js |
| freezeLong | 2029 | 9 | — | 0080-elements-1.js |
| thawLong | 2038 | 1 | — | 0080-elements-1.js |
| bindPinch | 2039 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2149 | 1 | — | 0080-elements-1.js |
| makeKey | 2188 | 46 | — | 0080-elements-1.js |
| bindPress | 2237 | 25 | — | 0080-elements-1.js |
| openVarPop | 2265 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2277 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2283 | 1 | — | 0080-elements-1.js |
| symPage | 2287 | 23 | — | 0080-elements-1.js |
| symFields | 2311 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2328 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2374 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2397 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2398 | 12 | — | 0080-elements-1.js |
| foldKeys | 2417 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2433 | 35 | — | 0080-elements-1.js |
| setPage | 2468 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2481 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2494 | 9 | — | 0080-elements-1.js |
| progOn | 2514 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2515 | 4 | — | 0080-elements-1.js |
| progType | 2520 | 7 | — | 0080-elements-1.js |
| progInt | 2528 | 5 | — | 0080-elements-1.js |
| progParts | 2533 | 11 | — | 0080-elements-1.js |
| progBand | 2545 | 10 | progEl | 0080-elements-1.js |
| progSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnClean | 2571 | 10 | — | 0080-elements-1.js |
| rpnItem | 2582 | 8 | — | 0080-elements-1.js |
| rpnLine | 2591 | 1 | — | 0080-elements-1.js |
| rpnFill | 2593 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2600 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2607 | 1 | — | 0080-elements-1.js |
| rpnSave | 2609 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2610 | 1 | — | 0080-elements-1.js |
| rpnKey | 2614 | 7 | — | 0080-elements-1.js |
| rpnArg | 2624 | 14 | — | 0080-elements-1.js |
| rpnWork | 2641 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2651 | 1 | — | 0080-elements-1.js |
| rpnTake | 2652 | 16 | — | 0080-elements-1.js |
| rpnOp | 2668 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2693 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2704 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2715 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2721 | 7 | — | 0080-elements-1.js |
| rpnShown | 2732 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2745 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2774 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2777 | 6 | — | 0080-elements-1.js |
| progRefresh | 2784 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2789 | 37 | — | 0080-elements-1.js |
| offerUndo | 2835 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2840 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2858 | 6 | — | 0080-elements-1.js |
| nfOpts | 2868 | 1 | — | 0080-elements-1.js |
| tgt | 2872 | 1 | — | 0080-elements-1.js |
| boxed | 2872 | 1 | — | 0080-elements-1.js |
| targetChanged | 2875 | 1 | — | 0080-elements-1.js |
| boxSelected | 2877 | 1 | — | 0080-elements-1.js |
| stepOver | 2879 | 1 | — | 0080-elements-1.js |
| insert | 2880 | 34 | — | 0080-elements-1.js |
| naturalKey | 2919 | 17 | — | 0080-elements-1.js |
| naturalMove | 2938 | 11 | — | 0080-elements-1.js |
| mlOn | 2957 | 1 | — | 0080-elements-1.js |
| mlSetup | 2968 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2999 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3001 | 1 | — | 0080-elements-1.js |
| mlFromField | 3005 | 22 | — | 0080-elements-1.js |
| mlPlain | 3027 | 5 | — | 0080-elements-1.js |
| mlChanged | 3034 | 9 | — | 0080-elements-1.js |
| mlText | 3043 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3044 | 2 | — | 0080-elements-1.js |
| mlWords | 3047 | 5 | — | 0080-elements-1.js |
| mlInsert | 3053 | 14 | — | 0080-elements-1.js |
| mlAction | 3068 | 8 | — | 0080-elements-1.js |
| action | 3076 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3166 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3285 | 14 | — | 0080-elements-1.js |
| autosize | 3299 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3321 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3328 | 15 | — | 0080-elements-1.js |
| revealX | 3343 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3366 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3401 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3402 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3438 | 1 | — | 0086-key-modes.js |
| kmParen | 3440 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3446 | 5 | — | 0086-key-modes.js |
| kmBuild | 3451 | 12 | — | 0086-key-modes.js |
| firstModes | 3464 | 5 | — | 0086-key-modes.js |
| kmTitle | 3469 | 1 | — | 0086-key-modes.js |
| kmChoose | 3470 | 5 | — | 0086-key-modes.js |
| kmSet | 3475 | 4 | — | 0086-key-modes.js |
| kmSync | 3480 | 23 | — | 0086-key-modes.js |
| kmLeave | 3504 | 1 | — | 0086-key-modes.js |
| focusExpr | 3505 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3519 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3538 | 9 | — | 0090-elements-2.js |
| givenExpr | 3554 | 29 | — | 0090-elements-2.js |
| normalizeField | 3583 | 7 | — | 0090-elements-2.js |
| noteField | 3600 | 9 | — | 0090-elements-2.js |
| stepField | 3609 | 13 | — | 0090-elements-2.js |
| syncTyping | 3624 | 1 | — | 0090-elements-2.js |
| exprChanged | 3625 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3646 | 1 | — | 0090-elements-2.js |
| asRead | 3647 | 1 | — | 0090-elements-2.js |
| treeProblem | 3649 | 23 | — | 0090-elements-2.js |
| isOpen | 3673 | 1 | — | 0090-elements-2.js |
| updateMathView | 3677 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3710 | 9 | — | 0090-elements-2.js |
| mathMarks | 3722 | 9 | — | 0090-elements-2.js |
| naturalSource | 3735 | 8 | — | 0090-elements-2.js |
| revealAt | 3743 | 10 | — | 0090-elements-2.js |
| revealIn | 3754 | 5 | — | 0090-elements-2.js |
| inputNotes | 3805 | 72 | — | 0090-elements-2.js |
| withNotes | 3879 | 10 | — | 0090-elements-2.js |
| previewFor | 3891 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3916 | 9 | — | 0090-elements-2.js |
| previewRefs | 3928 | 9 | — | 0090-elements-2.js |
| stopPreview | 3939 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3940 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3979 | 17 | — | 0090-elements-2.js |
| resultOf | 3998 | 1 | — | 0090-elements-2.js |
| shownText | 3999 | 6 | — | 0090-elements-2.js |
| displayResult | 4005 | 7 | — | 0090-elements-2.js |
| typedAgain | 4016 | 5 | — | 0090-elements-2.js |
| copyResultText | 4021 | 5 | — | 0090-elements-2.js |
| latexOf | 4029 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4063 | 20 | — | 0090-elements-2.js |
| ungroupText | 4085 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4091 | 4 | — | 0090-elements-2.js |
| resultText | 4095 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4106 | 40 | — | 0090-elements-2.js |
| supText | 4159 | 1 | — | 0090-elements-2.js |
| topApprox | 4161 | 13 | — | 0090-elements-2.js |
| answerWords | 4177 | 6 | — | 0090-elements-2.js |
| resultLines | 4184 | 7 | — | 0090-elements-2.js |
| hasUnits | 4192 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4200 | 7 | — | 0090-elements-2.js |
| numberNodes | 4210 | 41 | — | 0090-elements-2.js |
| plainInto | 4252 | 14 | — | 0090-elements-2.js |
| groupText | 4272 | 14 | — | 0090-elements-2.js |
| mathWords | 4290 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4354 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4385 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4422 | 7 | — | 0090-elements-2.js |
| showResult | 4429 | 20 | — | 0090-elements-2.js |
| showReply | 4449 | 1 | — | 0090-elements-2.js |
| fitLines | 4452 | 34 | — | 0090-elements-2.js |
| isMathWord | 4489 | 1 | — | 0090-elements-2.js |
| mathResult | 4492 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4703 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4704 | 6 | — | 0090-elements-2.js |
| argName | 4790 | 8 | — | 0090-elements-2.js |
| argNames | 4798 | 1 | — | 0090-elements-2.js |
| kindText | 4799 | 7 | — | 0090-elements-2.js |
| localMessage | 4808 | 16 | — | 0090-elements-2.js |
| sayable | 4832 | 1 | — | 0090-elements-2.js |
| POLE | 4833 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4834 | 1 | — | 0090-elements-2.js |
| typedCall | 4836 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4840 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4851 | 1 | — | 0100-giac-1.js |
| casKind | 4855 | 4 | — | 0100-giac-1.js |
| lateReply | 4859 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4861 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4874 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4875 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4885 | 7 | — | 0100-giac-1.js |
| casHint | 4893 | 13 | — | 0100-giac-1.js |
| casLoad | 4909 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4913 | 9 | — | 0100-giac-1.js |
| casFailText | 4924 | 1 | — | 0100-giac-1.js |
| casPlain | 4931 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4932 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4937 | 6 | — | 0100-giac-1.js |
| casChecks | 4946 | 1 | — | 0100-giac-1.js |
| casSame | 4947 | 1 | — | 0100-giac-1.js |
| casClose | 4947 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4948 | 1 | — | 0100-giac-1.js |
| casCheck | 4948 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4955 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4985 | 21 | — | 0100-giac-1.js |
| casAngled | 5011 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5017 | 16 | — | 0100-giac-1.js |
| casSigned | 5036 | 9 | — | 0100-giac-1.js |
| casTry | 5046 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5194 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5217 | 69 | — | 0100-giac-1.js |
| whyNone | 5287 | 6 | — | 0100-giac-1.js |
| topArgs | 5294 | 10 | — | 0100-giac-1.js |
| orderNote | 5306 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5309 | 1 | — | 0100-giac-1.js |
| engineForm | 5310 | 1 | — | 0100-giac-1.js |
| exactAgain | 5321 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5332 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5370 | 15 | — | 0100-giac-1.js |
| quantityName | 5385 | 1 | — | 0100-giac-1.js |
| dimText | 5387 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5399 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5409 | 11 | — | 0100-giac-1.js |
| targetOf | 5421 | 19 | — | 0100-giac-1.js |
| dimSum | 5441 | 1 | — | 0100-giac-1.js |
| powersOf | 5442 | 1 | — | 0100-giac-1.js |
| sourceOf | 5444 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5463 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5464 | 1 | — | 0100-giac-1.js |
| otherKind | 5465 | 1 | — | 0100-giac-1.js |
| nearKind | 5468 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5524 | 25 | — | 0100-giac-1.js |
| showPreview | 5557 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5569 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5570 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5571 | 39 | — | 0100-giac-1.js |
| inchHint | 5613 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5627 | 1 | — | 0100-giac-1.js |
| symbolNote | 5630 | 21 | — | 0100-giac-1.js |
| inNote | 5652 | 4 | — | 0100-giac-1.js |
| inchNote | 5656 | 10 | — | 0100-giac-1.js |
| cutMessage | 5667 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5689 | 1 | — | 0100-giac-1.js |
| fieldStep | 5690 | 1 | — | 0100-giac-1.js |
| later | 5691 | 1 | — | 0100-giac-1.js |
| waits | 5692 | 1 | — | 0100-giac-1.js |
| commit | 5713 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5732 | 7 | — | 0100-giac-1.js |
| exactCame | 5742 | 3 | — | 0100-giac-1.js |
| commitWork | 5745 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6030 | 1 | — | 0100-giac-1.js |
| keptStale | 6031 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6035 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6039 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6049 | 12 | — | 0100-giac-1.js |
| keepLine | 6061 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6102 | 20 | — | 0100-giac-1.js |
| releaseKept | 6124 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6156 | 1 | — | 0100-giac-1.js |
| keptCut | 6163 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6214 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6239 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6272 | 16 | — | 0100-giac-1.js |
| definitionKept | 6290 | 23 | — | 0100-giac-1.js |
| definitionMade | 6313 | 11 | — | 0100-giac-1.js |
| setInput | 6324 | 12 | — | 0100-giac-1.js |
| hasAns | 6342 | 1 | — | 0110-giac-2.js |
| ansResolved | 6343 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6364 | 7 | — | 0110-giac-2.js |
| announce | 6396 | 7 | — | 0110-giac-2.js |
| formBoxes | 6429 | 1 | — | 0110-giac-2.js |
| cfRow | 6431 | 1 | — | 0110-giac-2.js |
| cfCol | 6432 | 1 | — | 0110-giac-2.js |
| cfOp | 6433 | 1 | — | 0110-giac-2.js |
| cfBig | 6434 | 1 | — | 0110-giac-2.js |
| cfT | 6435 | 1 | — | 0110-giac-2.js |
| cfLbl | 6436 | 1 | — | 0110-giac-2.js |
| textWidth | 6536 | 1 | — | 0110-giac-2.js |
| cfTeX | 6538 | 1 | — | 0110-giac-2.js |
| renderTeX | 6539 | 4 | — | 0110-giac-2.js |
| scanBox | 6547 | 11 | — | 0110-giac-2.js |
| boxText | 6559 | 5 | — | 0110-giac-2.js |
| asUnknown | 6567 | 5 | — | 0110-giac-2.js |
| formUnknown | 6575 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6577 | 9 | — | 0110-giac-2.js |
| formVar | 6587 | 5 | — | 0110-giac-2.js |
| formValue | 6592 | 10 | — | 0110-giac-2.js |
| eqNames | 6603 | 4 | — | 0110-giac-2.js |
| countEq | 6607 | 1 | — | 0110-giac-2.js |
| formProblems | 6609 | 36 | — | 0110-giac-2.js |
| formMissing | 6646 | 9 | — | 0110-giac-2.js |
| openForm | 6656 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6779 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6841 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6865 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6915 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6919 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6954 | 7 | — | 0110-giac-2.js |
| showCellPos | 6961 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6966 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6995 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7005 | 1 | — | 0110-giac-2.js |
| buildEquations | 7006 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7040 | 2 | — | 0110-giac-2.js |
| removeEquation | 7042 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7053 | 6 | — | 0110-giac-2.js |
| eqSide | 7060 | 5 | — | 0110-giac-2.js |
| solveExpr | 7065 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7079 | 4 | — | 0110-giac-2.js |
| closeForm | 7083 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7095 | 4 | — | 0110-giac-2.js |
| focusBox | 7102 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7111 | 11 | — | 0110-giac-2.js |
| formEnter | 7125 | 17 | — | 0110-giac-2.js |
| formChanged | 7142 | 68 | — | 0110-giac-2.js |
| revealResult | 7214 | 14 | — | 0110-giac-2.js |
| formInsert | 7229 | 17 | — | 0110-giac-2.js |
| formCalculate | 7246 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7279 | 8 | — | 0110-giac-2.js |
| formRestore | 7287 | 8 | — | 0110-giac-2.js |
| formRemember | 7296 | 19 | — | 0110-giac-2.js |
| keepDraft | 7318 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7323 | 5 | — | 0110-giac-2.js |
| formStep | 7329 | 14 | — | 0110-giac-2.js |
| formClear | 7343 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7354 | 23 | — | 0110-giac-2.js |
| matrixCells | 7378 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7388 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7401 | 8 | — | 0110-giac-2.js |
| tableIn | 7418 | 18 | — | 0110-giac-2.js |
| splitRow | 7436 | 1 | — | 0110-giac-2.js |
| pasteValue | 7452 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7460 | 10 | — | 0110-giac-2.js |
| pastedValues | 7471 | 7 | — | 0110-giac-2.js |
| pastedCells | 7479 | 8 | — | 0110-giac-2.js |
| pasteText | 7489 | 6 | — | 0110-giac-2.js |
| clipApi | 7498 | 1 | — | 0110-giac-2.js |
| clipShow | 7501 | 4 | — | 0110-giac-2.js |
| clipLook | 7505 | 8 | — | 0110-giac-2.js |
| clipPaste | 7513 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7526 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7595 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7604 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7633 | 27 | — | 0110-giac-2.js |
| parseBlock | 7661 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7675 | 21 | — | 0110-giac-2.js |
| formPaste | 7696 | 28 | — | 0110-giac-2.js |
| splitTop | 7726 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7737 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7780 | 9 | — | 0110-giac-2.js |
| hasX | 7795 | 1 | — | 0110-giac-2.js |
| r6 | 7796 | 1 | — | 0110-giac-2.js |
| eqVars | 7797 | 4 | — | 0110-giac-2.js |
| formGraphable | 7801 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7821 | 12 | — | 0110-giac-2.js |
| around | 7833 | 1 | — | 0110-giac-2.js |
| pairText | 7834 | 1 | — | 0110-giac-2.js |
| formGraph | 7835 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7919 | 11 | — | 0120-giac-3.js |
| plotSystem | 7931 | 15 | — | 0120-giac-3.js |
| matrixRows | 7957 | 15 | — | 0120-giac-3.js |
| graphRoute | 7972 | 39 | — | 0120-giac-3.js |
| graphOf | 8011 | 23 | — | 0120-giac-3.js |
| graphLabel | 8035 | 2 | — | 0120-giac-3.js |
| plottable | 8042 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8051 | 1 | — | 0120-giac-3.js |
| beforeClose | 8053 | 4 | — | 0120-giac-3.js |
| selectBox | 8059 | 17 | — | 0120-giac-3.js |
| firstPart | 8078 | 1 | — | 0120-giac-3.js |
| referenceParts | 8092 | 1 | — | 0120-giac-3.js |
| referenceText | 8093 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8094 | 1 | — | 0120-giac-3.js |
| lineRefs | 8096 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8097 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8124 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8146 | 1 | — | 0120-giac-3.js |
| asValue | 8149 | 1 | — | 0120-giac-3.js |
| refsPut | 8151 | 23 | — | 0120-giac-3.js |
| putAns | 8180 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8191 | 1 | — | 0120-giac-3.js |
| isOwnName | 8202 | 1 | — | 0120-giac-3.js |
| ansApart | 8203 | 1 | — | 0120-giac-3.js |
| ansFixed | 8204 | 12 | — | 0120-giac-3.js |
| ansNot | 8216 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8230 | 1 | — | 0120-giac-3.js |
| hasConstant | 8263 | 4 | — | 0120-giac-3.js |
| rowValue | 8268 | 9 | — | 0120-giac-3.js |
| insertText | 8281 | 1 | — | 0120-giac-3.js |
| wrapValue | 8282 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8285 | 7 | — | 0120-giac-3.js |
| roundHowText | 8293 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8299 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8305 | 1 | — | 0120-giac-3.js |
| sureZeros | 8310 | 5 | — | 0120-giac-3.js |
| farFrom | 8316 | 8 | — | 0120-giac-3.js |
| halfUlp | 8325 | 1 | — | 0120-giac-3.js |
| keptValue | 8333 | 10 | — | 0120-giac-3.js |
| applyUnc | 8345 | 1 | — | 0120-giac-3.js |
| settlePM | 8350 | 1 | — | 0120-giac-3.js |
| settleUnc | 8355 | 23 | — | 0120-giac-3.js |
| pmRight | 8395 | 1 | — | 0120-giac-3.js |
| lossKind | 8396 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8411 | 1 | — | 0120-giac-3.js |
| lossFound | 8415 | 18 | — | 0120-giac-3.js |
| settleLoss | 8435 | 35 | — | 0120-giac-3.js |
| lossPreview | 8472 | 6 | — | 0120-giac-3.js |
| decParts | 8480 | 1 | — | 0120-giac-3.js |
| sigDigits | 8482 | 1 | — | 0120-giac-3.js |
| roundSig | 8484 | 1 | — | 0120-giac-3.js |
| decAgree | 8486 | 1 | — | 0120-giac-3.js |
| curPrecision | 8488 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8492 | 1 | — | 0120-giac-3.js |
| ansBack | 8508 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8526 | 1 | — | 0120-giac-3.js |
| bigGet | 8532 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8535 | 1 | — | 0120-giac-3.js |
| bigTried | 8536 | 1 | — | 0120-giac-3.js |
| hpGet | 8537 | 1 | — | 0120-giac-3.js |
| selUnc | 8541 | 5 | — | 0120-giac-3.js |
| lineUsable | 8547 | 1 | — | 0120-giac-3.js |
| refApprox | 8549 | 7 | — | 0120-giac-3.js |
| refineRefs | 8560 | 36 | — | 0120-giac-3.js |
| askExact | 8606 | 8 | — | 0120-giac-3.js |
| askValue | 8614 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8628 | 23 | — | 0120-giac-3.js |
| knowSure | 8653 | 26 | — | 0120-giac-3.js |
| sureRefs | 8680 | 6 | — | 0120-giac-3.js |
| lineAgain | 8691 | 1 | — | 0120-giac-3.js |
| ungrouped | 8692 | 1 | — | 0120-giac-3.js |
| bigExact | 8693 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8734 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8746 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8752 | 4 | — | 0120-giac-3.js |
| insertResult | 8757 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8796 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8805 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8807 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8813 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8814 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8822 | 1 | — | 0120-giac-3.js |
| renderHistory | 8830 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8869 | 4 | — | 0120-giac-3.js |
| drawOlder | 8873 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8888 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8892 | 12 | — | 0120-giac-3.js |
| historyItem | 8905 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8968 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8994 | 16 | — | 0120-giac-3.js |
| oneItems | 9017 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9018 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9019 | 11 | — | 0120-giac-3.js |
| oneLines | 9030 | 14 | — | 0120-giac-3.js |
| edgeFade | 9046 | 6 | — | 0120-giac-3.js |
| fadeSel | 9056 | 1 | — | 0120-giac-3.js |
| fadesIn | 9057 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9070 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9082 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9113 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9165 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9166 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9174 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9209 | 1 | — | 0120-giac-3.js |
| historyMenu | 9210 | 93 | — | 0120-giac-3.js |
| functionOfX | 9306 | 8 | — | 0120-giac-3.js |
| outerParens | 9315 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9334 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9393 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9403 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9413 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9426 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9431 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9445 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9458 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9461 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9481 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9487 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9488 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9495 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9525 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9526 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9530 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9548 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9666 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9714 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9905 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9967 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10002 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10023 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11137 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11151 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11160 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11161 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11178 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11182 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11183 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11195 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11205 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11267 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11307 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11440 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11482 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11489 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11490 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11502 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11503 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11504 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11505 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11511 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11537 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11551 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11558 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11574 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11643 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11685 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11694 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11703 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11712 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11722 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11738 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11746 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11752 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11768 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11773 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11785 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11786 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11788 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11791 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11797 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11810 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11811 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11813 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11820 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11838 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11849 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11854 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11875 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11885 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11895 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11902 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11910 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11911 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11960 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11964 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11974 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12023 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12041 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12042 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12043 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12044 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12047 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12052 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12059 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12062 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12075 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12077 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12088 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12096 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12124 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12126 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12140 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12156 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12190 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12204 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12211 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12212 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12224 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12229 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12391 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12401 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12419 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12428 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12449 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12455 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12476 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12482 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12492 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12507 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12539 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12544 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12583 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12613 | 4 | — | 0150-a-line-of-the.js |
| layers | 12617 | 17 | — | 0150-a-line-of-the.js |
| panel | 12636 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12681 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12756 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12764 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12781 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12832 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12862 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12889 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12894 | 14 | — | 0160-examples.js |
| runStarter | 12908 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12918 | 1 | — | 0160-examples.js |
| useExample | 13060 | 4 | — | 0160-examples.js |
| openExamples | 13064 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13100 | 8 | — | 0170-catalogs.js |
| readCatalog | 13108 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13173 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13181 | 7 | — | 0170-catalogs.js |
| catName | 13229 | 1 | — | 0170-catalogs.js |
| openCatalog | 13399 | 68 | — | 0170-catalogs.js |
| localName | 13472 | 8 | — | 0170-catalogs.js |
| catalogRow | 13480 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13520 | 6 | — | 0170-catalogs.js |
| argSep | 13528 | 1 | — | 0170-catalogs.js |
| syntaxText | 13529 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13540 | 4 | — | 0170-catalogs.js |
| useItem | 13544 | 5 | — | 0170-catalogs.js |
| unitText | 13587 | 5 | — | 0170-catalogs.js |
| loadSugData | 13592 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13599 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13627 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13643 | 15 | — | 0170-catalogs.js |
| unitsIn | 13660 | 14 | — | 0170-catalogs.js |
| unitNote | 13674 | 1 | — | 0170-catalogs.js |
| conversionChips | 13704 | 13 | — | 0170-catalogs.js |
| nameChips | 13719 | 40 | — | 0170-catalogs.js |
| unitCategory | 13760 | 4 | — | 0170-catalogs.js |
| showSuggest | 13764 | 11 | — | 0170-catalogs.js |
| applySuggest | 13776 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13803 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13845 | 62 | — | 0170-catalogs.js |
| argContext | 13913 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13931 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13968 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14000 | 1 | — | 0180-plot.js |
| topParts | 14002 | 12 | — | 0180-plot.js |
| topEquals | 14015 | 9 | — | 0180-plot.js |
| polarText | 14025 | 1 | — | 0180-plot.js |
| lineItems | 14027 | 28 | — | 0180-plot.js |
| equal2dKey | 14059 | 1 | — | 0180-plot.js |
| equal2dFor | 14060 | 9 | — | 0180-plot.js |
| plotItems | 14069 | 7 | — | 0180-plot.js |
| itemDefines | 14079 | 1 | — | 0180-plot.js |
| boxKind | 14094 | 1 | — | 0180-plot.js |
| tRange | 14096 | 1 | — | 0180-plot.js |
| sampleCurve | 14098 | 28 | — | 0180-plot.js |
| marchCells | 14128 | 48 | — | 0180-plot.js |
| gridAxis | 14176 | 1 | — | 0180-plot.js |
| computeImplicit | 14178 | 50 | — | 0180-plot.js |
| implicitWindow | 14229 | 8 | — | 0180-plot.js |
| shownExpr | 14240 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14252 | 1 | — | 0190-sliders.js |
| fkLetters | 14255 | 4 | — | 0190-sliders.js |
| sliderLetters | 14259 | 10 | — | 0190-sliders.js |
| withSliders | 14270 | 4 | — | 0190-sliders.js |
| sliderOf | 14277 | 9 | — | 0190-sliders.js |
| sliderSet | 14286 | 5 | — | 0190-sliders.js |
| sliderValues | 14291 | 5 | — | 0190-sliders.js |
| sliderShown | 14296 | 1 | — | 0190-sliders.js |
| sliderBox | 14299 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14427 | 22 | — | 0190-sliders.js |
| sliderGif | 14451 | 39 | — | 0190-sliders.js |
| frameWithBand | 14491 | 12 | — | 0190-sliders.js |
| closedCurve | 14505 | 6 | — | 0190-sliders.js |
| selfCrossings | 14517 | 35 | — | 0190-sliders.js |
| crossesItself | 14552 | 40 | — | 0190-sliders.js |
| polarCover | 14601 | 42 | — | 0190-sliders.js |
| overlapShare | 14643 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14683 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14714 | 1 | — | 0190-sliders.js |
| curveValue | 14715 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14736 | 23 | — | 0190-sliders.js |
| computeCurves | 14759 | 12 | — | 0190-sliders.js |
| curvesBox | 14772 | 8 | — | 0190-sliders.js |
| drawCurves | 14780 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14800 | 10 | — | 0190-sliders.js |
| openPlot | 14810 | 213 | — | 0190-sliders.js |
| openPlotWith | 15031 | 30 | — | 0190-sliders.js |
| askEngine | 15066 | 4 | — | 0190-sliders.js |
| askNumber | 15075 | 4 | — | 0190-sliders.js |
| askText | 15081 | 1 | — | 0190-sliders.js |
| withoutC | 15085 | 8 | — | 0190-sliders.js |
| applyPending | 15094 | 45 | — | 0190-sliders.js |
| compute | 15139 | 98 | — | 0190-sliders.js |
| autoView | 15237 | 50 | — | 0190-sliders.js |
| ctlRoom | 15288 | 4 | — | 0190-sliders.js |
| withoutRoom | 15293 | 5 | — | 0190-sliders.js |
| gifRoom | 15299 | 5 | — | 0190-sliders.js |
| niceStep | 15304 | 6 | — | 0190-sliders.js |
| fmt | 15311 | 7 | — | 0190-sliders.js |
| gridValues | 15320 | 8 | — | 0190-sliders.js |
| viewOk | 15329 | 4 | — | 0190-sliders.js |
| draw | 15333 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15444 | 27 | — | 0190-sliders.js |
| shortValue | 15473 | 10 | — | 0190-sliders.js |
| zoom | 15483 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15514 | 134 | — | 0190-sliders.js |
| showPoint | 15648 | 22 | — | 0190-sliders.js |
| setItems | 15671 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15703 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15751 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15752 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15757 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15773 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15777 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15778 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15793 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15822 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15836 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15861 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15929 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15931 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15935 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15947 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15961 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15967 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15976 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16002 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16020 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16044 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16056 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16065 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16068 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16070 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16078 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16098 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16121 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16131 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16145 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16171 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16173 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16179 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16202 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16204 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16224 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16247 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16253 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16260 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16282 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16313 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16319 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16329 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16361 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16381 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16383 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16393 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16411 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16419 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16426 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16443 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16455 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16468 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16470 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16475 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16481 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16482 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16484 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16485 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16492 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16502 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16510 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16562 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16567 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16575 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16590 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16622 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16691 | 65 | — | 0230-area.js |
| syncAreaBox | 16757 | 8 | — | 0230-area.js |
| setAreaOpen | 16767 | 11 | — | 0230-area.js |
| revToggled | 16780 | 11 | — | 0230-area.js |
| revFailed | 16799 | 6 | — | 0230-area.js |
| revLit | 16805 | 1 | — | 0230-area.js |
| revTo3d | 16806 | 25 | — | 0230-area.js |
| revHint | 16833 | 13 | — | 0230-area.js |
| revReady | 16848 | 7 | — | 0230-area.js |
| buildShapes | 16859 | 27 | — | 0230-area.js |
| buildShapes2d | 16886 | 1 | — | 0230-area.js |
| drawShape2d | 16889 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16901 | 23 | — | 0230-area.js |
| areaG | 16924 | 1 | — | 0230-area.js |
| areaTyped | 16928 | 1 | — | 0230-area.js |
| areaPairChanged | 16929 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17001 | 16 | — | 0230-area.js |
| findCrossings | 17021 | 44 | — | 0230-area.js |
| crossingsOver | 17068 | 12 | — | 0230-area.js |
| niceNumber | 17082 | 14 | — | 0230-area.js |
| short | 17096 | 1 | — | 0230-area.js |
| splitRoots | 17098 | 8 | — | 0230-area.js |
| computeArea | 17109 | 12 | — | 0230-area.js |
| areaNotDrawn | 17122 | 10 | — | 0230-area.js |
| areaKey | 17133 | 4 | — | 0230-area.js |
| showAreaMode | 17137 | 7 | — | 0230-area.js |
| setAreaMode | 17144 | 11 | — | 0230-area.js |
| revealArea | 17156 | 9 | — | 0230-area.js |
| computeAreaOnly | 17166 | 95 | — | 0230-area.js |
| seriesY | 17263 | 11 | — | 0230-area.js |
| drawArea | 17274 | 88 | — | 0230-area.js |
| fmtK | 17363 | 5 | — | 0230-area.js |
| revState | 17369 | 4 | — | 0230-area.js |
| revUndoable | 17373 | 12 | — | 0230-area.js |
| revRestore | 17385 | 7 | — | 0230-area.js |
| revOpen | 17393 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17412 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17413 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17415 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17420 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17432 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17435 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17448 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17463 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17512 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17519 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17526 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17537 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17560 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17581 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17595 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17605 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17609 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17664 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17666 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17812 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17839 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17930 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18076 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18108 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18121 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18137 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18138 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18140 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18152 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18165 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18172 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18176 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18187 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18393 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18410 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18576 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18594 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18597 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18621 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18641 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18648 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18673 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18686 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18752 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18865 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18900 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18913 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18943 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18965 | 1 | — | 0260-volume.js |
| shapeTo3d | 18967 | 7 | — | 0260-volume.js |
| buildVolume3d | 18974 | 146 | — | 0260-volume.js |
| volumeAuto | 19122 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19134 | 7 | — | 0260-volume.js |
| drawSphere | 19143 | 26 | — | 0260-volume.js |
| clearVolume | 19170 | 8 | — | 0260-volume.js |
| setVolumeShade | 19180 | 15 | — | 0260-volume.js |
| solidNow | 19203 | 7 | — | 0260-volume.js |
| showSolidValues | 19210 | 17 | — | 0260-volume.js |
| solidRefresh | 19228 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19233 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19240 | 30 | — | 0260-volume.js |
| volumeSetup | 19271 | 10 | — | 0260-volume.js |
| realRegion | 19291 | 10 | — | 0260-volume.js |
| findRealRegion | 19301 | 58 | — | 0260-volume.js |
| signChanges | 19360 | 9 | — | 0260-volume.js |
| polar | 19369 | 1 | — | 0260-volume.js |
| regionExpr | 19372 | 6 | — | 0260-volume.js |
| regionNumeric | 19380 | 10 | — | 0260-volume.js |
| regionDigits | 19391 | 1 | — | 0260-volume.js |
| regionExact | 19397 | 1 | — | 0260-volume.js |
| regionIntegral | 19400 | 8 | — | 0260-volume.js |
| aboutValue | 19409 | 1 | — | 0260-volume.js |
| computeVolume | 19412 | 32 | — | 0260-volume.js |
| encOffer | 19447 | 9 | — | 0260-volume.js |
| computeSurface | 19458 | 71 | — | 0260-volume.js |
| encD | 19552 | 1 | — | 0260-volume.js |
| encGrid | 19554 | 5 | — | 0260-volume.js |
| encParts | 19560 | 22 | — | 0260-volume.js |
| encEdge | 19584 | 14 | — | 0260-volume.js |
| nearSimples | 19599 | 12 | — | 0260-volume.js |
| nearSimple | 19611 | 1 | — | 0260-volume.js |
| shiftSq | 19613 | 1 | — | 0260-volume.js |
| encValues | 19615 | 1 | — | 0260-volume.js |
| encRound | 19617 | 39 | — | 0260-volume.js |
| encRect | 19658 | 33 | — | 0260-volume.js |
| encSum | 19693 | 28 | — | 0260-volume.js |
| encNumeric | 19723 | 6 | — | 0260-volume.js |
| encText | 19730 | 12 | — | 0260-volume.js |
| encExpr | 19744 | 13 | — | 0260-volume.js |
| encIntegral | 19759 | 20 | — | 0260-volume.js |
| encRegion | 19782 | 34 | — | 0260-volume.js |
| computeEnclosed | 19817 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19907 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19908 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19921 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19933 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19954 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19956 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20056 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20129 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20146 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20146 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20148 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20156 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20171 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20179 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20185 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20220 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20230 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20242 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20326 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20332 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20341 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20420 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20422 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20431 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20456 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20487 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20553 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20573 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20586 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20597 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20598 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20604 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20663 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20663 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20664 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20665 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20704 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20719 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20725 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20749 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20758 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20793 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20800 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20803 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20810 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20828 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20835 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20863 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20870 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20875 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20876 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21066 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21079 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21129 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21137 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21153 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21187 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21205 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21206 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21213 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21219 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21231 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21236 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21251 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21270 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21291 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21341 | 10 | — | 0290-3d-plot-1.js |
| labText | 21352 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21355 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21356 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21367 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21382 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21387 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21406 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21421 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21450 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21452 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21454 | 1 | — | 0290-3d-plot-1.js |
| digits | 21456 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21466 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21470 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21477 | 29 | — | 0290-3d-plot-1.js |
| digText | 21507 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21516 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21518 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21520 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21524 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21536 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21616 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21625 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21641 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21648 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21821 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21848 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21877 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21898 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21910 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21923 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21936 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21994 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21997 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22026 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22104 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22135 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22176 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22221 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22228 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22234 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22243 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22248 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22254 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22255 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22256 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22260 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22261 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22262 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22270 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22322 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22346 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22403 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22433 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22466 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22490 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22497 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22556 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22563 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22774 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22793 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22836 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22839 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22840 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22842 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22846 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22852 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22967 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23016 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23036 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23171 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23184 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23241 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23362 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23527 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23570 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23771 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23792 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23794 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23805 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23824 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23855 | 1 | — | 0310-3d-plot-3.js |
| pp | 23857 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23860 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23867 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23877 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23884 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23922 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23962 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23970 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23977 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24007 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24009 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24016 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24033 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24047 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24122 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24237 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24307 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24336 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24389 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24414 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24473 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24485 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24737 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24741 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25528 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25541 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25562 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25593 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25813 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25814 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25816 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25831 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25832 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25838 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25849 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25850 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25896 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25930 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25953 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25977 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25997 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26014 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26019 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26025 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26039 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26040 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26057 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26083 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26097 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26121 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26134 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26161 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26704 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26710 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26714 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26715 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26716 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26722 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26741 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26799 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26803 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26809 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26817 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26830 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27035 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27092 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27095 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27098 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27099 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27100 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27126 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27133 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27145 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27154 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27174 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27197 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27203 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27207 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27226 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27264 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27308 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27342 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27344 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27345 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27351 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27353 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27365 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27378 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27390 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27401 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27420 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27433 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27455 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27462 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27474 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27479 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27524 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27552 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27567 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27615 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27863 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27888 | 14 | — | 0380-user-definitions.js |
| noteNames | 27903 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27922 | 8 | — | 0380-user-definitions.js |
| noArgument | 27931 | 1 | — | 0380-user-definitions.js |
| savedForm | 27933 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27938 | 30 | — | 0380-user-definitions.js |
| renameDef | 27972 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27983 | 5 | — | 0380-user-definitions.js |
| defsNow | 28021 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28027 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28043 | 1 | — | 0380-user-definitions.js |
| openDefs | 28044 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28199 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28207 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28226 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28254 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28264 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28265 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28274 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28285 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28295 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28339 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28360 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28372 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28385 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28398 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28399 | 28 | — | 0400-history-search-selection.js |
| selKey | 28432 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28433 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28457 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28482 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28490 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28519 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28527 | 12 | — | 0400-history-search-selection.js |
| selMore | 28539 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28612 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28617 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28629 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28630 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28646 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28655 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28685 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28699 | 7 | — | 0410-memory-keys.js |
| showMemory | 28706 | 10 | — | 0410-memory-keys.js |
| memOp | 28722 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28741 | 1 | — | 0410-memory-keys.js |
| memRecall | 28750 | 3 | — | 0410-memory-keys.js |
| memAdd | 28755 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28825 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28839 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28856 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28861 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28878 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28888 | 5 | — | 0420-what-is-new.js |
| CARDS | 28895 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28903 | 5 | — | 0420-what-is-new.js |
| closeNews | 28910 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28911 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28955 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28978 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28979 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28982 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28993 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28995 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29024 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29034 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29039 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29048 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29098 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29100 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29116 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29126 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29136 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29144 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29146 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29167 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29189 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29207 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29216 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29233 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29236 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29242 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29251 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29261 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29272 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29297 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29301 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29308 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29329 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29330 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29344 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29350 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29356 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29371 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29475 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29482 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29510 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29516 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29525 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29532 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29539 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29541 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29547 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29552 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29557 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29558 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29559 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29568 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29573 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29584 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29591 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29615 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29618 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29635 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29666 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29673 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29676 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29679 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29683 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29694 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29713 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29935 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29952 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29954 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29962 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29966 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29973 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29982 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29989 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29996 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30019 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30020 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30024 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30036 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30050 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30112 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30145 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30232 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30245 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30282 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30284 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30286 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30289 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30296 | 1 | — | 0440-everyday-calculations.js |
| grown | 30299 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30301 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30380 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30382 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30421 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30452 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30474 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30533 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30543 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30553 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30651 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30725 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30774 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30851 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30895 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30905 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30965 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30972 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30974 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31002 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31048 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31067 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31073 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31079 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31126 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31142 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31144 | 5 | — | 0460-statistics-1.js |
| statNum | 31150 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31165 | 5 | — | 0460-statistics-1.js |
| statVal | 31174 | 4 | — | 0460-statistics-1.js |
| statPlain | 31186 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31197 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31209 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31221 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31234 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31241 | 4 | — | 0460-statistics-1.js |
| statMedian | 31251 | 1 | — | 0460-statistics-1.js |
| statSum | 31255 | 5 | — | 0460-statistics-1.js |
| statOne | 31261 | 17 | — | 0460-statistics-1.js |
| allSame | 31281 | 1 | — | 0460-statistics-1.js |
| statLine | 31284 | 17 | — | 0460-statistics-1.js |
| statR2 | 31303 | 10 | — | 0460-statistics-1.js |
| statModels | 31314 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31431 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31445 | 1 | — | 0460-statistics-1.js |
| notePut | 31446 | 1 | — | 0460-statistics-1.js |
| noteSum | 31447 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31448 | 21 | — | 0460-statistics-1.js |
| slipKey | 31497 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31499 | 155 | — | 0460-statistics-1.js |
| importDecode | 31669 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31687 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31708 | 7 | — | 0460-statistics-1.js |
| importParse | 31716 | 33 | — | 0460-statistics-1.js |
| importFailText | 31749 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31762 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31777 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31853 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31877 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31883 | 2 | — | 0460-statistics-1.js |
| noteWord | 31887 | 1 | — | 0460-statistics-1.js |
| noteUses | 31889 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31903 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32592 | 9 | — | 0470-statistics-2.js |
| DISTS | 32602 | 7 | — | 0470-statistics-2.js |
| distCheck | 32611 | 7 | — | 0470-statistics-2.js |
| distPdf | 32619 | 14 | — | 0470-statistics-2.js |
| distMoments | 32654 | 7 | — | 0470-statistics-2.js |
| distRange | 32661 | 8 | — | 0470-statistics-2.js |
| distExpr | 32675 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32692 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32735 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32763 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32779 | 8 | — | 0470-statistics-2.js |
| tickNum | 32787 | 1 | — | 0470-statistics-2.js |
| binStep | 32791 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32802 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32804 | 1 | — | 0470-statistics-2.js |
| statsNow | 32810 | 1 | — | 0470-statistics-2.js |
| statsWith | 32817 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32829 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32852 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32866 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33617 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33623 | 5 | — | 0470-statistics-2.js |
| unitKind | 33641 | 1 | — | 0470-statistics-2.js |
| convUnits | 33644 | 1 | — | 0470-statistics-2.js |
| unitShort | 33646 | 1 | — | 0470-statistics-2.js |
| unitName | 33648 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33650 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33651 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33653 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33655 | 4 | — | 0470-statistics-2.js |
| plainText | 33665 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33667 | 6 | — | 0470-statistics-2.js |
| currencySign | 33674 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33681 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33683 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33686 | 1 | — | 0470-statistics-2.js |
| unitParts | 33688 | 13 | — | 0470-statistics-2.js |
| unitWords | 33702 | 1 | — | 0470-statistics-2.js |
| unitFind | 33704 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33726 | 33 | — | 0470-statistics-2.js |
| openConverter | 33761 | 5 | — | 0470-statistics-2.js |
| convertPane | 33773 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33780 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34241 | 1 | — | 0480-tools-1.js |
| toolMatches | 34242 | 6 | — | 0480-tools-1.js |
| toolTexts | 34253 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34266 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34275 | 4 | — | 0480-tools-1.js |
| toolMoment | 34284 | 1 | — | 0480-tools-1.js |
| toolCopy | 34285 | 1 | — | 0480-tools-1.js |
| toolKeep | 34286 | 1 | — | 0480-tools-1.js |
| toolMemo | 34288 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34289 | 1 | — | 0480-tools-1.js |
| itApi | 34290 | 8 | — | 0480-tools-1.js |
| loadCAD | 34299 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34305 | 4 | — | 0480-tools-1.js |
| cadApi | 34309 | 12 | — | 0480-tools-1.js |
| openCAD | 34321 | 4 | — | 0480-tools-1.js |
| pickCad | 34327 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34352 | 8 | — | 0480-tools-1.js |
| cadArrived | 34360 | 26 | — | 0480-tools-1.js |
| loadAR | 34387 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34390 | 4 | — | 0480-tools-1.js |
| arApi | 34396 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34403 | 3 | — | 0480-tools-1.js |
| loadTech | 34409 | 4 | — | 0480-tools-1.js |
| jsonOf | 34413 | 1 | — | 0480-tools-1.js |
| techApi | 34414 | 23 | — | 0480-tools-1.js |
| openTech | 34437 | 3 | — | 0480-tools-1.js |
| openToolLine | 34441 | 1 | — | 0480-tools-1.js |
| itKindOf | 34446 | 17 | — | 0480-tools-1.js |
| itWork | 34463 | 4 | — | 0480-tools-1.js |
| itPreview | 34468 | 8 | — | 0480-tools-1.js |
| itCommit | 34477 | 13 | — | 0480-tools-1.js |
| updateItBand | 34493 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34509 | 3 | — | 0480-tools-1.js |
| useTool | 34512 | 11 | — | 0480-tools-1.js |
| toolRow | 34523 | 5 | — | 0480-tools-1.js |
| openTools | 34528 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34594 | 2 | — | 0480-tools-1.js |
| PV | 34597 | 23 | — | 0480-tools-1.js |
| PHYS | 34622 | 146 | — | 0480-tools-1.js |
| sigDigits | 34769 | 8 | — | 0480-tools-1.js |
| sigRound | 34781 | 17 | — | 0480-tools-1.js |
| unitShow | 34799 | 1 | — | 0480-tools-1.js |
| supNum | 34800 | 1 | — | 0480-tools-1.js |
| unitDim | 34803 | 8 | — | 0480-tools-1.js |
| closedExpr | 34814 | 1 | — | 0480-tools-1.js |
| physValue | 34815 | 16 | — | 0480-tools-1.js |
| physParse | 34832 | 6 | — | 0480-tools-1.js |
| physAsk | 34851 | 1 | — | 0480-tools-1.js |
| physGate | 34853 | 21 | — | 0480-tools-1.js |
| physSolve | 34874 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34926 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35123 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35124 | 1 | — | 0480-tools-1.js |
| prRng | 35127 | 5 | — | 0480-tools-1.js |
| prGcd | 35132 | 1 | — | 0480-tools-1.js |
| prQ | 35133 | 1 | — | 0480-tools-1.js |
| prQtext | 35134 | 1 | — | 0480-tools-1.js |
| prPoly | 35137 | 9 | — | 0480-tools-1.js |
| prMake | 35147 | 75 | — | 0480-tools-1.js |
| prSteps | 35223 | 1 | — | 0480-tools-1.js |
| prAsk | 35224 | 6 | — | 0480-tools-1.js |
| prAnswer | 35231 | 8 | — | 0480-tools-1.js |
| prParts | 35240 | 7 | — | 0480-tools-1.js |
| prJudge | 35248 | 23 | — | 0480-tools-1.js |
| prHint | 35272 | 11 | — | 0480-tools-1.js |
| prRedo | 35283 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35284 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35285 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35289 | 2 | — | 0480-tools-1.js |
| prIsIT | 35291 | 1 | — | 0480-tools-1.js |
| prSub | 35292 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35293 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35294 | 76 | — | 0480-tools-1.js |
| prAskIT | 35370 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35396 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35408 | 18 | — | 0480-tools-1.js |
| prHintIT | 35427 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35455 | 32 | — | 0480-tools-1.js |
| itGoName | 35603 | 6 | — | 0490-tools-2.js |
| itGo | 35609 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35614 | 23 | — | 0490-tools-2.js |
| openITIndex | 35637 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35651 | 13 | — | 0490-tools-2.js |
| prPrint | 35664 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35674 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35784 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35868 | 1 | — | 0490-tools-2.js |
| cardOf | 35877 | 1 | — | 0490-tools-2.js |
| levelName | 35878 | 1 | — | 0490-tools-2.js |
| openLearn | 35879 | 30 | — | 0490-tools-2.js |
| cardGraph | 35910 | 37 | — | 0490-tools-2.js |
| cardExample | 35951 | 18 | — | 0490-tools-2.js |
| cardSection | 35969 | 1 | — | 0490-tools-2.js |
| symLearned | 35986 | 1 | — | 0490-tools-2.js |
| symDictInto | 35987 | 25 | — | 0490-tools-2.js |
| symExample | 36016 | 7 | — | 0490-tools-2.js |
| symSlider | 36024 | 28 | — | 0490-tools-2.js |
| openSymCard | 36053 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36080 | 33 | — | 0490-tools-2.js |
| openCard | 36114 | 34 | — | 0490-tools-2.js |
| autoArgs | 36149 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36150 | 27 | — | 0490-tools-2.js |
| keyWhere | 36181 | 8 | — | 0490-tools-2.js |
| howShown | 36189 | 1 | — | 0490-tools-2.js |
| howGo | 36190 | 1 | — | 0490-tools-2.js |
| howRow | 36191 | 9 | — | 0490-tools-2.js |
| cardForLine | 36201 | 24 | — | 0490-tools-2.js |
| cardKeys | 36226 | 1 | — | 0490-tools-2.js |
| cardHow | 36231 | 7 | — | 0490-tools-2.js |
| lsE | 36239 | 1 | — | 0490-tools-2.js |
| lsS | 36240 | 1 | — | 0490-tools-2.js |
| ownText | 36242 | 1 | — | 0490-tools-2.js |
| lessonFill | 36253 | 10 | — | 0490-tools-2.js |
| prHow | 36265 | 1 | — | 0490-tools-2.js |
| unitSheet | 36268 | 10 | — | 0490-tools-2.js |
| newestLine | 36281 | 1 | — | 0490-tools-2.js |
| openToolId | 36282 | 1 | — | 0490-tools-2.js |
| open3dTry | 36283 | 7 | — | 0490-tools-2.js |
| needLine | 36290 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36291 | 36 | — | 0490-tools-2.js |
| openAppCard | 36327 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36346 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36351 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36359 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36371 | 8 | — | 0500-lists.js |
| openLists | 36379 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36403 | 2 | — | 0510-result-actions.js |
| copyActs | 36405 | 1 | — | 0510-result-actions.js |
| valueSheet | 36406 | 6 | — | 0510-result-actions.js |
| resultSheet | 36420 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36433 | 7 | — | 0510-result-actions.js |
| keepResult | 36448 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36458 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36634 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36842 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36884 | 1 | — | 0520-settings.js |
| updateChips | 36885 | 12 | — | 0520-settings.js |
| fitBar | 36905 | 6 | — | 0520-settings.js |
| fitEntry | 36930 | 27 | — | 0520-settings.js |
| fieldInSight | 36959 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36969 | 10 | — | 0520-settings.js |
| precisionOther | 36980 | 6 | — | 0520-settings.js |
| cycle | 36986 | 7 | — | 0520-settings.js |
| quickNow | 36997 | 1 | — | 0520-settings.js |
| quickSheet | 36998 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37020 | 6 | — | 0520-settings.js |
| saveSettings | 37031 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37049 | 5 | — | 0530-about.js |
| shareApp | 37055 | 6 | — | 0530-about.js |
| sendFeedback | 37063 | 9 | — | 0530-about.js |
| openAbout | 37072 | 51 | — | 0530-about.js |
| loadLicenses | 37124 | 10 | — | 0530-about.js |
| openLicenses | 37134 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37163 | 1 | — | 0540-pro.js |
| proPrompt | 37169 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37206 | 5 | — | 0540-pro.js |
| openTerms | 37214 | 1 | — | 0540-pro.js |
| cautionLine | 37220 | 4 | — | 0540-pro.js |
| joinSentences | 37225 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37230 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37242 | 1 | — | 0540-pro.js |
| PRO_LINE | 37244 | 24 | — | 0540-pro.js |
| PRO_INFO | 37269 | 32 | — | 0540-pro.js |
| proFeatures | 37305 | 7 | — | 0540-pro.js |
| proIco | 37335 | 6 | — | 0540-pro.js |
| freeFeatures | 37342 | 6 | — | 0540-pro.js |
| openPro | 37348 | 7 | — | 0540-pro.js |
| proStrip | 37359 | 18 | — | 0540-pro.js |
| fillPro | 37377 | 78 | — | 0540-pro.js |
| buyPro | 37455 | 4 | — | 0540-pro.js |
| restorePro | 37459 | 5 | — | 0540-pro.js |
| proChanged | 37465 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37481 | 30 | — | 0550-export.js |
| plainNumber | 37516 | 4 | — | 0550-export.js |
| clearHistImport | 37528 | 4 | histImport | 0550-export.js |
| importHistory | 37532 | 6 | histImport | 0550-export.js |
| csvContext | 37553 | 6 | — | 0550-export.js |
| readContext | 37559 | 13 | — | 0550-export.js |
| mapSnapshot | 37572 | 1 | — | 0550-export.js |
| fitFormOk | 37577 | 1 | — | 0550-export.js |
| histArith | 37578 | 1 | — | 0550-export.js |
| histValueOk | 37579 | 1 | — | 0550-export.js |
| saysExact | 37582 | 1 | — | 0550-export.js |
| keptValueOk | 37583 | 1 | — | 0550-export.js |
| histDec | 37591 | 1 | — | 0550-export.js |
| histKindCell | 37599 | 1 | — | 0550-export.js |
| histValueCell | 37607 | 1 | — | 0550-export.js |
| histSolFits | 37610 | 9 | — | 0550-export.js |
| histValueFits | 37622 | 21 | — | 0550-export.js |
| histToolFromFile | 37647 | 15 | — | 0550-export.js |
| exprForm | 37666 | 1 | — | 0550-export.js |
| histKeyExpr | 37667 | 1 | — | 0550-export.js |
| histFromComma | 37669 | 7 | — | 0550-export.js |
| histFromFile | 37680 | 6 | — | 0550-export.js |
| histExprFromFile | 37689 | 4 | — | 0550-export.js |
| histMinute | 37695 | 1 | — | 0550-export.js |
| histFileSame | 37708 | 23 | — | 0550-export.js |
| histAnswerKey | 37734 | 6 | — | 0550-export.js |
| histSameLine | 37743 | 2 | — | 0550-export.js |
| renumberRead | 37749 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37764 | 6 | — | 0550-export.js |
| parseHistoryFile | 37771 | 94 | — | 0550-export.js |
| histCsvKey | 37890 | 1 | — | 0550-export.js |
| readHistoryFile | 37899 | 85 | histPinned | 0550-export.js |
| historyFileText | 37988 | 1 | — | 0550-export.js |
| exportHistory | 37991 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38015 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38020 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38028 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38038 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38044 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38053 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38071 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38101 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38124 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38136 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38147 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38185 | 7 | — | 0570-back-pause.js |
| resetKeys | 38196 | 5 | — | 0570-back-pause.js |
| resetSheet | 38201 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38226 | 12 | — | 0570-back-pause.js |
| undoReady | 38240 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38244 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38246 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38249 | 7 | — | 0570-back-pause.js |
| resetAll | 38256 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38286 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38295 | 23 | — | 0570-back-pause.js |
| defsOf | 38318 | 1 | — | 0570-back-pause.js |
| namesGone | 38320 | 10 | — | 0570-back-pause.js |
| putBackLater | 38333 | 7 | — | 0570-back-pause.js |
| lostSheet | 38342 | 10 | — | 0570-back-pause.js |
| resetUndo | 38352 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38413 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38422 | 4 | — | 0570-back-pause.js |
| plainObj | 38426 | 1 | — | 0570-back-pause.js |
| keptInner | 38428 | 1 | — | 0570-back-pause.js |
| nameOk | 38430 | 1 | — | 0570-back-pause.js |
| textOk | 38431 | 1 | — | 0570-back-pause.js |
| defVarOk | 38432 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38433 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38436 | 2 | — | 0570-back-pause.js |
| backupValue | 38439 | 57 | — | 0570-back-pause.js |
| backupCheck | 38499 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38548 | 4 | — | 0570-back-pause.js |
| utf8Size | 38573 | 10 | — | 0570-back-pause.js |
| megabytes | 38583 | 1 | — | 0570-back-pause.js |
| groupedInt | 38584 | 1 | — | 0570-back-pause.js |
| backupOver | 38586 | 35 | — | 0570-back-pause.js |
| backupData | 38622 | 24 | — | 0570-back-pause.js |
| backupExport | 38646 | 31 | — | 0570-back-pause.js |
| backupSaved | 38678 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38692 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38710 | 13 | — | 0570-back-pause.js |
| backupArrived | 38724 | 7 | — | 0570-back-pause.js |
| backupSheet | 38732 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38762 | 1 | — | 0570-back-pause.js |
| defineEach | 38764 | 13 | — | 0570-back-pause.js |
| backupApply | 38777 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38828 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38829 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38862 | 3 | — | 0580-boot.js |
| activeSkin | 38865 | 1 | — | 0580-boot.js |
| skinFace | 38867 | 6 | — | 0580-boot.js |
| openSettingAt | 38874 | 8 | — | 0580-boot.js |
| openThemes | 38883 | 5 | — | 0580-boot.js |
| closeSkinTip | 38893 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38894 | 21 | skinTip | 0580-boot.js |
| tellBars | 38918 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38928 | 7 | — | 0580-boot.js |
| addKeyHint | 38936 | 4 | — | 0580-boot.js |
| syncKeyHints | 38940 | 6 | — | 0580-boot.js |
| fitKeyHints | 38948 | 13 | — | 0580-boot.js |
| applyTheme | 38962 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38993 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39018 | 19 | — | 0580-boot.js |
| chooseLanguage | 39040 | 5 | — | 0580-boot.js |
| langAutoLabel | 39046 | 5 | — | 0580-boot.js |
| langAutoNote | 39051 | 1 | — | 0580-boot.js |
| setLanguage | 39052 | 25 | — | 0580-boot.js |
| boot | 39101 | 29 | — | 0580-boot.js |
| startupMark | 39135 | 8 | — | 0580-boot.js |
| startEngine | 39143 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
