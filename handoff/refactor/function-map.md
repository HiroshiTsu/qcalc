# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,361、ページの関数の一番上の関数 1,808、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24783 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32960 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31978 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26203 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5763 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33877 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24527 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27657 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29781 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14852 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36735 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18235 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26872 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23612 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9737 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20918 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35027 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22605 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21690 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18458 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12255 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23404 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31571 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28086 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19022 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34722 | 146 | tools | 0480-tools-1.js |
| revShells | 17714 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17978 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5062 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15556 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12425 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1892 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2887 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1713 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11479 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1899 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2392 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28267 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8852 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2854 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28380 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31850 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1896 | 57 | 2 | keepLine, releaseKept |
| histSel | 1873 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1901 | 8 | 2 | liveCell, liveCellOff |
| page | 2183 | 8 | 2 | setPage, settingsChanged |
| sugData | 13594 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1875 | 5 | 2 | memAdd, memOp |
| backupTip | 38934 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1873 | 4 | 2 | closeNews, showNews |
| fromBand | 1902 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5685 | 4 | 2 | commit, commitWork |
| stopping | 5685 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38999 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1873 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1901 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1972 | 2 | 2 | autoFold, foldKeys |
| refitT | 867 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 953 | 1 | 2 | openSettings, saveSettings |
| livePending | 1900 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3607 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5685 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12914 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13594 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37628 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38242 | 1 | 2 | fileSaved, saveText |
| S | 918 | 81 | 1 | openSettings |
| NF | 985 | 46 | 1 | applyNumFmt |
| commaMode | 985 | 30 | 1 | applyNumFmt |
| engineReady | 3607 | 11 | 1 | startEngine |
| ansNos | 1731 | 10 | 1 | setAnsNos |
| PRO | 1271 | 6 | 1 | proChanged |
| dualKeys | 2392 | 6 | 1 | applyDualKeys |
| keysFolded | 2436 | 6 | 1 | foldKeys |
| rpnKeys | 2347 | 5 | 1 | buildKeypad |
| histTouching | 1915 | 4 | 1 | histTouchEnd |
| digitsSeen | 29197 | 4 | 1 | digitsMark |
| histReveal | 1905 | 3 | 1 | revealHistLine |
| pinch | 2032 | 3 | 1 | bindPinch |
| engineName | 37140 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1900 | 2 | 1 | showPreview |
| progEl | 2564 | 2 | 1 | progBand |
| rpnEl | 2764 | 2 | 1 | rpnPaint |
| previewTimer | 3607 | 2 | 1 | exprChanged |
| busyTimer | 5685 | 2 | 1 | commitWork |
| flashTimer | 6056 | 2 | 1 | flashRecorded |
| iRad | 15967 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 845 | 1 | — | 0040-settings.js |
| clampText | 846 | 1 | — | 0040-settings.js |
| textFactor | 847 | 1 | — | 0040-settings.js |
| textScale | 848 | 1 | — | 0040-settings.js |
| histScale | 849 | 1 | — | 0040-settings.js |
| wrapMode | 857 | 1 | — | 0040-settings.js |
| wrapChars | 858 | 1 | — | 0040-settings.js |
| applyWrap | 859 | 5 | — | 0040-settings.js |
| applyTextSize | 870 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 886 | 5 | refitT | 0040-settings.js |
| setTextFactor | 893 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 967 | 4 | — | 0050-number-format.js |
| localeFormat | 974 | 11 | — | 0050-number-format.js |
| groupLike | 992 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1007 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1046 | 14 | — | 0050-number-format.js |
| isDigit | 1060 | 1 | — | 0050-number-format.js |
| ungroupDots | 1066 | 5 | — | 0050-number-format.js |
| unApart | 1074 | 1 | — | 0050-number-format.js |
| toInternal | 1075 | 12 | — | 0050-number-format.js |
| basedPoint | 1088 | 1 | — | 0050-number-format.js |
| toDisplay | 1093 | 1 | — | 0050-number-format.js |
| answerDisplay | 1095 | 1 | — | 0050-number-format.js |
| withSigns | 1096 | 7 | — | 0050-number-format.js |
| displayed | 1103 | 8 | — | 0050-number-format.js |
| mathSource | 1128 | 13 | — | 0050-number-format.js |
| commaMath | 1142 | 17 | — | 0050-number-format.js |
| decSign | 1160 | 1 | — | 0050-number-format.js |
| digitSpaces | 1172 | 27 | — | 0050-number-format.js |
| groupedRun | 1202 | 11 | — | 0050-number-format.js |
| barsProblem | 1216 | 5 | — | 0050-number-format.js |
| formatProblem | 1222 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1272 | 8 | — | 0060-pro.js |
| proOffered | 1280 | 1 | — | 0060-pro.js |
| hasPro | 1281 | 1 | — | 0060-pro.js |
| proGate | 1352 | 6 | — | 0060-pro.js |
| maxPrecision | 1358 | 1 | — | 0060-pro.js |
| try3dLeft | 1368 | 4 | — | 0060-pro.js |
| can3d | 1372 | 1 | — | 0060-pro.js |
| may3d | 1374 | 1 | — | 0060-pro.js |
| open3dOk | 1376 | 6 | — | 0060-pro.js |
| startTry3d | 1382 | 6 | — | 0060-pro.js |
| endTry3d | 1389 | 7 | — | 0060-pro.js |
| showTry3d | 1396 | 1 | — | 0060-pro.js |
| trycadLeft | 1401 | 1 | — | 0060-pro.js |
| trycadMark | 1405 | 1 | — | 0060-pro.js |
| trycadWasOn | 1406 | 1 | — | 0060-pro.js |
| cadOk | 1407 | 12 | — | 0060-pro.js |
| endTrycad | 1419 | 6 | — | 0060-pro.js |
| left3d | 1427 | 6 | — | 0060-pro.js |
| reviewApi | 1457 | 4 | — | 0060-pro.js |
| reviewRec | 1461 | 1 | — | 0060-pro.js |
| installTime | 1469 | 6 | — | 0060-pro.js |
| reviewWhy | 1476 | 22 | — | 0060-pro.js |
| reviewMoment | 1499 | 6 | — | 0060-pro.js |
| askReview | 1505 | 6 | — | 0060-pro.js |
| reviewNote | 1511 | 1 | — | 0060-pro.js |
| noteUse | 1517 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1522 | 9 | — | 0060-pro.js |
| reviewDone | 1532 | 7 | — | 0060-pro.js |
| decimalsOnly | 1546 | 1 | — | 0060-pro.js |
| withFraction | 1548 | 1 | — | 0060-pro.js |
| optsFor | 1549 | 4 | — | 0060-pro.js |
| addNotes | 1556 | 4 | — | 0060-pro.js |
| exactBeside | 1563 | 4 | — | 0060-pro.js |
| plainerForms | 1567 | 19 | — | 0060-pro.js |
| engineOpts | 1586 | 7 | — | 0060-pro.js |
| timeLimit | 1618 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1636 | 14 | — | 0070-history.js |
| histLineCheck | 1678 | 16 | — | 0070-history.js |
| validAnsNo | 1694 | 1 | — | 0070-history.js |
| histNoOf | 1712 | 1 | — | 0070-history.js |
| numberLines | 1715 | 6 | histNo | 0070-history.js |
| ansSkip | 1730 | 1 | — | 0070-history.js |
| setAnsNos | 1739 | 4 | ansNos | 0070-history.js |
| ansOf | 1745 | 13 | — | 0070-history.js |
| ansFollowHistory | 1760 | 9 | — | 0070-history.js |
| ansOfNow | 1770 | 7 | — | 0070-history.js |
| keepAsAns | 1779 | 15 | — | 0070-history.js |
| ansAgain | 1794 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1817 | 6 | — | 0070-history.js |
| ansNowAt | 1824 | 6 | — | 0070-history.js |
| toAsk | 1845 | 1 | — | 0070-history.js |
| askUses | 1846 | 16 | — | 0070-history.js |
| saveHistoryNow | 1863 | 1 | — | 0070-history.js |
| trimHistory | 1866 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1926 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1932 | 1 | — | 0080-elements-1.js |
| histUser | 1933 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1934 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1960 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1975 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1986 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2008 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2014 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2033 | 1 | — | 0080-elements-1.js |
| pinchApply | 2036 | 9 | — | 0080-elements-1.js |
| freezeLong | 2049 | 9 | — | 0080-elements-1.js |
| thawLong | 2058 | 1 | — | 0080-elements-1.js |
| bindPinch | 2059 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2169 | 1 | — | 0080-elements-1.js |
| makeKey | 2208 | 46 | — | 0080-elements-1.js |
| bindPress | 2257 | 25 | — | 0080-elements-1.js |
| openVarPop | 2285 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2297 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2303 | 1 | — | 0080-elements-1.js |
| symPage | 2307 | 23 | — | 0080-elements-1.js |
| symFields | 2331 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2348 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2394 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2417 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2418 | 12 | — | 0080-elements-1.js |
| foldKeys | 2437 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2453 | 35 | — | 0080-elements-1.js |
| setPage | 2488 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2501 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2514 | 9 | — | 0080-elements-1.js |
| progOn | 2534 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2535 | 4 | — | 0080-elements-1.js |
| progType | 2540 | 7 | — | 0080-elements-1.js |
| progInt | 2548 | 5 | — | 0080-elements-1.js |
| progParts | 2553 | 11 | — | 0080-elements-1.js |
| progBand | 2565 | 10 | progEl | 0080-elements-1.js |
| progSave | 2575 | 1 | — | 0080-elements-1.js |
| rpnClean | 2591 | 10 | — | 0080-elements-1.js |
| rpnItem | 2602 | 8 | — | 0080-elements-1.js |
| rpnLine | 2611 | 1 | — | 0080-elements-1.js |
| rpnFill | 2613 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2620 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2627 | 1 | — | 0080-elements-1.js |
| rpnSave | 2629 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2630 | 1 | — | 0080-elements-1.js |
| rpnKey | 2634 | 7 | — | 0080-elements-1.js |
| rpnArg | 2644 | 14 | — | 0080-elements-1.js |
| rpnWork | 2661 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2671 | 1 | — | 0080-elements-1.js |
| rpnTake | 2672 | 16 | — | 0080-elements-1.js |
| rpnOp | 2688 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2713 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2724 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2735 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2741 | 7 | — | 0080-elements-1.js |
| rpnShown | 2752 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2765 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2794 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2797 | 6 | — | 0080-elements-1.js |
| progRefresh | 2804 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2809 | 37 | — | 0080-elements-1.js |
| offerUndo | 2855 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2860 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2878 | 6 | — | 0080-elements-1.js |
| nfOpts | 2888 | 1 | — | 0080-elements-1.js |
| tgt | 2892 | 1 | — | 0080-elements-1.js |
| boxed | 2892 | 1 | — | 0080-elements-1.js |
| targetChanged | 2895 | 1 | — | 0080-elements-1.js |
| boxSelected | 2897 | 1 | — | 0080-elements-1.js |
| stepOver | 2899 | 1 | — | 0080-elements-1.js |
| insert | 2900 | 34 | — | 0080-elements-1.js |
| naturalKey | 2939 | 17 | — | 0080-elements-1.js |
| naturalMove | 2958 | 11 | — | 0080-elements-1.js |
| mlOn | 2977 | 1 | — | 0080-elements-1.js |
| mlSetup | 2988 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3019 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3021 | 1 | — | 0080-elements-1.js |
| mlFromField | 3025 | 22 | — | 0080-elements-1.js |
| mlPlain | 3047 | 5 | — | 0080-elements-1.js |
| mlChanged | 3054 | 9 | — | 0080-elements-1.js |
| mlText | 3063 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3064 | 2 | — | 0080-elements-1.js |
| mlWords | 3067 | 5 | — | 0080-elements-1.js |
| mlInsert | 3073 | 14 | — | 0080-elements-1.js |
| mlAction | 3088 | 8 | — | 0080-elements-1.js |
| action | 3096 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3186 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3305 | 14 | — | 0080-elements-1.js |
| autosize | 3319 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3341 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3348 | 15 | — | 0080-elements-1.js |
| revealX | 3363 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3386 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3421 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3422 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3458 | 1 | — | 0086-key-modes.js |
| kmParen | 3460 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3466 | 5 | — | 0086-key-modes.js |
| kmBuild | 3471 | 12 | — | 0086-key-modes.js |
| firstModes | 3484 | 5 | — | 0086-key-modes.js |
| kmTitle | 3489 | 1 | — | 0086-key-modes.js |
| kmChoose | 3490 | 5 | — | 0086-key-modes.js |
| kmSet | 3495 | 4 | — | 0086-key-modes.js |
| kmSync | 3500 | 23 | — | 0086-key-modes.js |
| kmLeave | 3524 | 1 | — | 0086-key-modes.js |
| focusExpr | 3525 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3539 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3558 | 9 | — | 0090-elements-2.js |
| givenExpr | 3574 | 23 | — | 0090-elements-2.js |
| normalizeField | 3597 | 7 | — | 0090-elements-2.js |
| noteField | 3614 | 9 | — | 0090-elements-2.js |
| stepField | 3623 | 13 | — | 0090-elements-2.js |
| syncTyping | 3638 | 1 | — | 0090-elements-2.js |
| exprChanged | 3639 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3660 | 1 | — | 0090-elements-2.js |
| asRead | 3661 | 1 | — | 0090-elements-2.js |
| treeProblem | 3663 | 23 | — | 0090-elements-2.js |
| isOpen | 3687 | 1 | — | 0090-elements-2.js |
| updateMathView | 3691 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3724 | 9 | — | 0090-elements-2.js |
| mathMarks | 3736 | 9 | — | 0090-elements-2.js |
| naturalSource | 3751 | 8 | — | 0090-elements-2.js |
| revealAt | 3759 | 10 | — | 0090-elements-2.js |
| revealIn | 3770 | 5 | — | 0090-elements-2.js |
| inputNotes | 3821 | 72 | — | 0090-elements-2.js |
| withNotes | 3895 | 10 | — | 0090-elements-2.js |
| previewFor | 3907 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3932 | 9 | — | 0090-elements-2.js |
| previewRefs | 3944 | 9 | — | 0090-elements-2.js |
| stopPreview | 3955 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3956 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3995 | 17 | — | 0090-elements-2.js |
| resultOf | 4014 | 1 | — | 0090-elements-2.js |
| shownText | 4015 | 6 | — | 0090-elements-2.js |
| displayResult | 4021 | 7 | — | 0090-elements-2.js |
| typedAgain | 4032 | 5 | — | 0090-elements-2.js |
| copyResultText | 4037 | 5 | — | 0090-elements-2.js |
| latexOf | 4045 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4079 | 20 | — | 0090-elements-2.js |
| ungroupText | 4101 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4107 | 4 | — | 0090-elements-2.js |
| resultText | 4111 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4122 | 40 | — | 0090-elements-2.js |
| supText | 4175 | 1 | — | 0090-elements-2.js |
| topApprox | 4177 | 13 | — | 0090-elements-2.js |
| answerWords | 4193 | 6 | — | 0090-elements-2.js |
| resultLines | 4200 | 7 | — | 0090-elements-2.js |
| hasUnits | 4208 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4216 | 7 | — | 0090-elements-2.js |
| numberNodes | 4226 | 41 | — | 0090-elements-2.js |
| plainInto | 4268 | 14 | — | 0090-elements-2.js |
| groupText | 4288 | 14 | — | 0090-elements-2.js |
| mathWords | 4306 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4370 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4401 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4438 | 7 | — | 0090-elements-2.js |
| showResult | 4445 | 20 | — | 0090-elements-2.js |
| showReply | 4465 | 1 | — | 0090-elements-2.js |
| fitLines | 4468 | 34 | — | 0090-elements-2.js |
| isMathWord | 4505 | 1 | — | 0090-elements-2.js |
| mathResult | 4508 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4719 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4720 | 6 | — | 0090-elements-2.js |
| argName | 4806 | 8 | — | 0090-elements-2.js |
| argNames | 4814 | 1 | — | 0090-elements-2.js |
| kindText | 4815 | 7 | — | 0090-elements-2.js |
| localMessage | 4824 | 16 | — | 0090-elements-2.js |
| sayable | 4848 | 1 | — | 0090-elements-2.js |
| POLE | 4849 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4850 | 1 | — | 0090-elements-2.js |
| typedCall | 4852 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4856 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4867 | 1 | — | 0100-giac-1.js |
| casKind | 4871 | 4 | — | 0100-giac-1.js |
| lateReply | 4875 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4877 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4890 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4891 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4901 | 7 | — | 0100-giac-1.js |
| casHint | 4909 | 13 | — | 0100-giac-1.js |
| casLoad | 4925 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4929 | 9 | — | 0100-giac-1.js |
| casFailText | 4940 | 1 | — | 0100-giac-1.js |
| casPlain | 4947 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4948 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4953 | 6 | — | 0100-giac-1.js |
| casChecks | 4962 | 1 | — | 0100-giac-1.js |
| casSame | 4963 | 1 | — | 0100-giac-1.js |
| casClose | 4963 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4964 | 1 | — | 0100-giac-1.js |
| casCheck | 4964 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4971 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5001 | 21 | — | 0100-giac-1.js |
| casAngled | 5027 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5033 | 16 | — | 0100-giac-1.js |
| casSigned | 5052 | 9 | — | 0100-giac-1.js |
| casTry | 5062 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5210 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5233 | 64 | — | 0100-giac-1.js |
| whyNone | 5298 | 6 | — | 0100-giac-1.js |
| topArgs | 5305 | 10 | — | 0100-giac-1.js |
| orderNote | 5317 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5320 | 1 | — | 0100-giac-1.js |
| engineForm | 5321 | 1 | — | 0100-giac-1.js |
| exactAgain | 5332 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5343 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5381 | 15 | — | 0100-giac-1.js |
| quantityName | 5396 | 1 | — | 0100-giac-1.js |
| dimText | 5398 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5410 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5420 | 11 | — | 0100-giac-1.js |
| targetOf | 5432 | 19 | — | 0100-giac-1.js |
| dimSum | 5452 | 1 | — | 0100-giac-1.js |
| powersOf | 5453 | 1 | — | 0100-giac-1.js |
| sourceOf | 5455 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5474 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5475 | 1 | — | 0100-giac-1.js |
| otherKind | 5476 | 1 | — | 0100-giac-1.js |
| nearKind | 5479 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5535 | 25 | — | 0100-giac-1.js |
| showPreview | 5568 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5580 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5581 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5582 | 39 | — | 0100-giac-1.js |
| inchHint | 5624 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5638 | 1 | — | 0100-giac-1.js |
| symbolNote | 5641 | 21 | — | 0100-giac-1.js |
| inNote | 5663 | 4 | — | 0100-giac-1.js |
| inchNote | 5667 | 10 | — | 0100-giac-1.js |
| cutMessage | 5678 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5700 | 1 | — | 0100-giac-1.js |
| fieldStep | 5701 | 1 | — | 0100-giac-1.js |
| later | 5702 | 1 | — | 0100-giac-1.js |
| waits | 5703 | 1 | — | 0100-giac-1.js |
| commit | 5724 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5743 | 5 | — | 0100-giac-1.js |
| unanswered | 5750 | 7 | — | 0100-giac-1.js |
| exactCame | 5760 | 3 | — | 0100-giac-1.js |
| commitWork | 5763 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6048 | 1 | — | 0100-giac-1.js |
| keptStale | 6049 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6053 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6057 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6067 | 12 | — | 0100-giac-1.js |
| keepLine | 6079 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6120 | 20 | — | 0100-giac-1.js |
| releaseKept | 6142 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6174 | 1 | — | 0100-giac-1.js |
| keptCut | 6181 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6232 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6257 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6290 | 16 | — | 0100-giac-1.js |
| definitionKept | 6308 | 23 | — | 0100-giac-1.js |
| definitionMade | 6331 | 11 | — | 0100-giac-1.js |
| setInput | 6342 | 12 | — | 0100-giac-1.js |
| hasAns | 6360 | 1 | — | 0110-giac-2.js |
| ansResolved | 6361 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6382 | 7 | — | 0110-giac-2.js |
| announce | 6414 | 7 | — | 0110-giac-2.js |
| formBoxes | 6447 | 1 | — | 0110-giac-2.js |
| cfRow | 6449 | 1 | — | 0110-giac-2.js |
| cfCol | 6450 | 1 | — | 0110-giac-2.js |
| cfOp | 6451 | 1 | — | 0110-giac-2.js |
| cfBig | 6452 | 1 | — | 0110-giac-2.js |
| cfT | 6453 | 1 | — | 0110-giac-2.js |
| cfLbl | 6454 | 1 | — | 0110-giac-2.js |
| textWidth | 6554 | 1 | — | 0110-giac-2.js |
| cfTeX | 6556 | 1 | — | 0110-giac-2.js |
| renderTeX | 6557 | 4 | — | 0110-giac-2.js |
| scanBox | 6565 | 11 | — | 0110-giac-2.js |
| boxText | 6577 | 5 | — | 0110-giac-2.js |
| asUnknown | 6585 | 5 | — | 0110-giac-2.js |
| formUnknown | 6593 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6595 | 9 | — | 0110-giac-2.js |
| formVar | 6605 | 5 | — | 0110-giac-2.js |
| formValue | 6610 | 10 | — | 0110-giac-2.js |
| eqNames | 6621 | 4 | — | 0110-giac-2.js |
| countEq | 6625 | 1 | — | 0110-giac-2.js |
| formProblems | 6627 | 36 | — | 0110-giac-2.js |
| formMissing | 6664 | 9 | — | 0110-giac-2.js |
| openForm | 6674 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6797 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6859 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6883 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6933 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6937 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6972 | 7 | — | 0110-giac-2.js |
| showCellPos | 6979 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6984 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7013 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7023 | 1 | — | 0110-giac-2.js |
| buildEquations | 7024 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7058 | 2 | — | 0110-giac-2.js |
| removeEquation | 7060 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7071 | 6 | — | 0110-giac-2.js |
| eqSide | 7078 | 5 | — | 0110-giac-2.js |
| solveExpr | 7083 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7097 | 4 | — | 0110-giac-2.js |
| closeForm | 7101 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7113 | 4 | — | 0110-giac-2.js |
| focusBox | 7120 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7129 | 11 | — | 0110-giac-2.js |
| formEnter | 7143 | 17 | — | 0110-giac-2.js |
| formChanged | 7160 | 68 | — | 0110-giac-2.js |
| revealResult | 7232 | 14 | — | 0110-giac-2.js |
| formInsert | 7247 | 17 | — | 0110-giac-2.js |
| formCalculate | 7264 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7297 | 8 | — | 0110-giac-2.js |
| formRestore | 7305 | 8 | — | 0110-giac-2.js |
| formRemember | 7314 | 19 | — | 0110-giac-2.js |
| keepDraft | 7336 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7341 | 5 | — | 0110-giac-2.js |
| formStep | 7347 | 14 | — | 0110-giac-2.js |
| formClear | 7361 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7372 | 23 | — | 0110-giac-2.js |
| matrixCells | 7396 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7406 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7419 | 8 | — | 0110-giac-2.js |
| tableIn | 7436 | 18 | — | 0110-giac-2.js |
| splitRow | 7454 | 1 | — | 0110-giac-2.js |
| pasteValue | 7470 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7478 | 10 | — | 0110-giac-2.js |
| pastedValues | 7489 | 7 | — | 0110-giac-2.js |
| pastedCells | 7497 | 8 | — | 0110-giac-2.js |
| pasteText | 7507 | 6 | — | 0110-giac-2.js |
| clipApi | 7516 | 1 | — | 0110-giac-2.js |
| clipShow | 7519 | 4 | — | 0110-giac-2.js |
| clipLook | 7523 | 8 | — | 0110-giac-2.js |
| clipPaste | 7531 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7544 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7613 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7622 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7651 | 27 | — | 0110-giac-2.js |
| parseBlock | 7679 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7693 | 21 | — | 0110-giac-2.js |
| formPaste | 7714 | 28 | — | 0110-giac-2.js |
| splitTop | 7744 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7755 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7798 | 9 | — | 0110-giac-2.js |
| hasX | 7813 | 1 | — | 0110-giac-2.js |
| r6 | 7814 | 1 | — | 0110-giac-2.js |
| eqVars | 7815 | 4 | — | 0110-giac-2.js |
| formGraphable | 7819 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7839 | 12 | — | 0110-giac-2.js |
| around | 7851 | 1 | — | 0110-giac-2.js |
| pairText | 7853 | 1 | — | 0110-giac-2.js |
| formGraph | 7854 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7938 | 11 | — | 0120-giac-3.js |
| plotSystem | 7950 | 15 | — | 0120-giac-3.js |
| matrixRows | 7976 | 15 | — | 0120-giac-3.js |
| graphRoute | 7991 | 39 | — | 0120-giac-3.js |
| graphOf | 8030 | 23 | — | 0120-giac-3.js |
| graphLabel | 8054 | 2 | — | 0120-giac-3.js |
| plottable | 8061 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8070 | 1 | — | 0120-giac-3.js |
| beforeClose | 8072 | 4 | — | 0120-giac-3.js |
| selectBox | 8078 | 17 | — | 0120-giac-3.js |
| firstPart | 8097 | 1 | — | 0120-giac-3.js |
| referenceParts | 8111 | 1 | — | 0120-giac-3.js |
| referenceText | 8112 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8113 | 1 | — | 0120-giac-3.js |
| lineRefs | 8115 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8116 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8143 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8165 | 1 | — | 0120-giac-3.js |
| asValue | 8168 | 1 | — | 0120-giac-3.js |
| refsPut | 8170 | 23 | — | 0120-giac-3.js |
| putAns | 8199 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8210 | 1 | — | 0120-giac-3.js |
| isOwnName | 8221 | 1 | — | 0120-giac-3.js |
| ansApart | 8222 | 1 | — | 0120-giac-3.js |
| ansFixed | 8223 | 12 | — | 0120-giac-3.js |
| ansNot | 8235 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8249 | 1 | — | 0120-giac-3.js |
| hasConstant | 8282 | 4 | — | 0120-giac-3.js |
| rowValue | 8287 | 9 | — | 0120-giac-3.js |
| insertText | 8300 | 1 | — | 0120-giac-3.js |
| wrapValue | 8301 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8304 | 7 | — | 0120-giac-3.js |
| roundHowText | 8312 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8318 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8324 | 1 | — | 0120-giac-3.js |
| sureZeros | 8329 | 5 | — | 0120-giac-3.js |
| farFrom | 8335 | 8 | — | 0120-giac-3.js |
| halfUlp | 8344 | 1 | — | 0120-giac-3.js |
| keptValue | 8352 | 11 | — | 0120-giac-3.js |
| applyUnc | 8365 | 1 | — | 0120-giac-3.js |
| settlePM | 8370 | 1 | — | 0120-giac-3.js |
| settleUnc | 8375 | 24 | — | 0120-giac-3.js |
| pmRight | 8416 | 1 | — | 0120-giac-3.js |
| lossKind | 8417 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8432 | 1 | — | 0120-giac-3.js |
| lossFound | 8436 | 18 | — | 0120-giac-3.js |
| settleLoss | 8456 | 35 | — | 0120-giac-3.js |
| lossPreview | 8493 | 6 | — | 0120-giac-3.js |
| decParts | 8501 | 1 | — | 0120-giac-3.js |
| sigDigits | 8503 | 1 | — | 0120-giac-3.js |
| roundSig | 8505 | 1 | — | 0120-giac-3.js |
| decAgree | 8507 | 1 | — | 0120-giac-3.js |
| curPrecision | 8509 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8513 | 1 | — | 0120-giac-3.js |
| ansBack | 8529 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8547 | 1 | — | 0120-giac-3.js |
| bigGet | 8553 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8556 | 1 | — | 0120-giac-3.js |
| bigTried | 8557 | 1 | — | 0120-giac-3.js |
| hpGet | 8558 | 1 | — | 0120-giac-3.js |
| selUnc | 8562 | 5 | — | 0120-giac-3.js |
| lineUsable | 8568 | 1 | — | 0120-giac-3.js |
| refApprox | 8570 | 7 | — | 0120-giac-3.js |
| refineRefs | 8581 | 36 | — | 0120-giac-3.js |
| askExact | 8627 | 8 | — | 0120-giac-3.js |
| askValue | 8635 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8651 | 23 | — | 0120-giac-3.js |
| knowSure | 8676 | 26 | — | 0120-giac-3.js |
| sureRefs | 8703 | 6 | — | 0120-giac-3.js |
| lineAgain | 8714 | 1 | — | 0120-giac-3.js |
| ungrouped | 8715 | 1 | — | 0120-giac-3.js |
| bigExact | 8716 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8757 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8769 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8775 | 4 | — | 0120-giac-3.js |
| insertResult | 8780 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8819 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8828 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8830 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8836 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8837 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8845 | 1 | — | 0120-giac-3.js |
| renderHistory | 8853 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8892 | 4 | — | 0120-giac-3.js |
| drawOlder | 8896 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8911 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8915 | 12 | — | 0120-giac-3.js |
| historyItem | 8928 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8991 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9017 | 16 | — | 0120-giac-3.js |
| oneItems | 9040 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9041 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9042 | 11 | — | 0120-giac-3.js |
| oneLines | 9053 | 14 | — | 0120-giac-3.js |
| edgeFade | 9069 | 6 | — | 0120-giac-3.js |
| fadeSel | 9079 | 1 | — | 0120-giac-3.js |
| fadesIn | 9080 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9093 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9105 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9136 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9188 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9189 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9197 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9232 | 1 | — | 0120-giac-3.js |
| historyMenu | 9233 | 93 | — | 0120-giac-3.js |
| functionOfX | 9329 | 8 | — | 0120-giac-3.js |
| outerParens | 9338 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9357 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9416 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9426 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9436 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9449 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9454 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9466 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9468 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9481 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9484 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9504 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9510 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9518 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9548 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9549 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9553 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9571 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9689 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9737 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9928 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9990 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10025 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10046 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11160 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11174 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11177 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11183 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11184 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11206 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11218 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11228 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11290 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11330 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11463 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11505 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11512 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11513 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11525 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11526 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11527 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11528 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11534 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11560 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11574 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11581 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11597 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11666 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11708 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11717 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11726 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11735 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11745 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11761 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11769 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11775 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11791 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11796 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11808 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11809 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11811 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11814 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11820 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11833 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11834 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11836 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11843 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11864 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11875 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11880 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11901 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11911 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11921 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11928 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11936 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11937 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11986 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11990 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12000 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12049 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12067 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12068 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12069 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12070 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12073 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12078 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12085 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12088 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12101 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12103 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12114 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12122 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12150 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12152 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12166 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12182 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12216 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12230 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12237 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12238 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12250 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12255 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12417 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12427 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12445 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12454 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12475 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12481 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12502 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12508 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12518 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12533 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12565 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12570 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12609 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12639 | 4 | — | 0150-a-line-of-the.js |
| layers | 12643 | 17 | — | 0150-a-line-of-the.js |
| panel | 12662 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12707 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12782 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12790 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12807 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12858 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12888 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12915 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12920 | 14 | — | 0160-examples.js |
| runStarter | 12934 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12944 | 1 | — | 0160-examples.js |
| useExample | 13086 | 4 | — | 0160-examples.js |
| openExamples | 13090 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13126 | 8 | — | 0170-catalogs.js |
| readCatalog | 13141 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13207 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13215 | 7 | — | 0170-catalogs.js |
| catName | 13263 | 1 | — | 0170-catalogs.js |
| openCatalog | 13433 | 68 | — | 0170-catalogs.js |
| localName | 13506 | 8 | — | 0170-catalogs.js |
| catalogRow | 13514 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13554 | 6 | — | 0170-catalogs.js |
| argSep | 13562 | 1 | — | 0170-catalogs.js |
| syntaxText | 13563 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13574 | 4 | — | 0170-catalogs.js |
| useItem | 13578 | 5 | — | 0170-catalogs.js |
| unitText | 13621 | 5 | — | 0170-catalogs.js |
| loadSugData | 13626 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13633 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13661 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13677 | 15 | — | 0170-catalogs.js |
| unitsIn | 13694 | 14 | — | 0170-catalogs.js |
| unitNote | 13708 | 1 | — | 0170-catalogs.js |
| conversionChips | 13746 | 13 | — | 0170-catalogs.js |
| nameChips | 13761 | 40 | — | 0170-catalogs.js |
| unitCategory | 13802 | 4 | — | 0170-catalogs.js |
| showSuggest | 13806 | 11 | — | 0170-catalogs.js |
| applySuggest | 13818 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13845 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13887 | 62 | — | 0170-catalogs.js |
| argContext | 13955 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13973 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14010 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14042 | 1 | — | 0180-plot.js |
| topParts | 14044 | 12 | — | 0180-plot.js |
| topEquals | 14057 | 9 | — | 0180-plot.js |
| polarText | 14067 | 1 | — | 0180-plot.js |
| lineItems | 14069 | 28 | — | 0180-plot.js |
| equal2dKey | 14101 | 1 | — | 0180-plot.js |
| equal2dFor | 14102 | 9 | — | 0180-plot.js |
| plotItems | 14111 | 7 | — | 0180-plot.js |
| itemDefines | 14121 | 1 | — | 0180-plot.js |
| boxKind | 14136 | 1 | — | 0180-plot.js |
| tRange | 14138 | 1 | — | 0180-plot.js |
| sampleCurve | 14140 | 28 | — | 0180-plot.js |
| marchCells | 14170 | 48 | — | 0180-plot.js |
| gridAxis | 14218 | 1 | — | 0180-plot.js |
| computeImplicit | 14220 | 50 | — | 0180-plot.js |
| implicitWindow | 14271 | 8 | — | 0180-plot.js |
| shownExpr | 14282 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14294 | 1 | — | 0190-sliders.js |
| fkLetters | 14297 | 4 | — | 0190-sliders.js |
| sliderLetters | 14301 | 10 | — | 0190-sliders.js |
| withSliders | 14312 | 4 | — | 0190-sliders.js |
| sliderOf | 14319 | 9 | — | 0190-sliders.js |
| sliderSet | 14328 | 5 | — | 0190-sliders.js |
| sliderValues | 14333 | 5 | — | 0190-sliders.js |
| sliderShown | 14338 | 1 | — | 0190-sliders.js |
| sliderBox | 14341 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14469 | 22 | — | 0190-sliders.js |
| sliderGif | 14493 | 39 | — | 0190-sliders.js |
| frameWithBand | 14533 | 12 | — | 0190-sliders.js |
| closedCurve | 14547 | 6 | — | 0190-sliders.js |
| selfCrossings | 14559 | 35 | — | 0190-sliders.js |
| crossesItself | 14594 | 40 | — | 0190-sliders.js |
| polarCover | 14643 | 42 | — | 0190-sliders.js |
| overlapShare | 14685 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14725 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14756 | 1 | — | 0190-sliders.js |
| curveValue | 14757 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14778 | 23 | — | 0190-sliders.js |
| computeCurves | 14801 | 12 | — | 0190-sliders.js |
| curvesBox | 14814 | 8 | — | 0190-sliders.js |
| drawCurves | 14822 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14842 | 10 | — | 0190-sliders.js |
| openPlot | 14852 | 213 | — | 0190-sliders.js |
| openPlotWith | 15073 | 30 | — | 0190-sliders.js |
| askEngine | 15108 | 4 | — | 0190-sliders.js |
| askNumber | 15117 | 4 | — | 0190-sliders.js |
| askText | 15123 | 1 | — | 0190-sliders.js |
| withoutC | 15127 | 8 | — | 0190-sliders.js |
| applyPending | 15136 | 45 | — | 0190-sliders.js |
| compute | 15181 | 98 | — | 0190-sliders.js |
| autoView | 15279 | 50 | — | 0190-sliders.js |
| ctlRoom | 15330 | 4 | — | 0190-sliders.js |
| withoutRoom | 15335 | 5 | — | 0190-sliders.js |
| gifRoom | 15341 | 5 | — | 0190-sliders.js |
| niceStep | 15346 | 6 | — | 0190-sliders.js |
| fmt | 15353 | 7 | — | 0190-sliders.js |
| gridValues | 15362 | 8 | — | 0190-sliders.js |
| viewOk | 15371 | 4 | — | 0190-sliders.js |
| draw | 15375 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15486 | 27 | — | 0190-sliders.js |
| shortValue | 15515 | 10 | — | 0190-sliders.js |
| zoom | 15525 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15556 | 134 | — | 0190-sliders.js |
| showPoint | 15690 | 22 | — | 0190-sliders.js |
| setItems | 15713 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15745 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15793 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15794 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15799 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15815 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15819 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15820 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15835 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15864 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15878 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15903 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15977 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15989 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16003 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16009 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16018 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16044 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16062 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16086 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16098 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16107 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16110 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16112 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16120 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16140 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16163 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16171 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16173 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16187 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16215 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16221 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16244 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16246 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16266 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16289 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16295 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16302 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16324 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16355 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16361 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16371 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16403 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16423 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16425 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16435 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16453 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16461 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16468 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16485 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16497 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16510 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16512 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16517 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16523 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16524 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16526 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16527 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16534 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16544 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16552 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16604 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16625 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16630 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16638 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16653 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16685 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16754 | 65 | — | 0230-area.js |
| syncAreaBox | 16820 | 8 | — | 0230-area.js |
| setAreaOpen | 16830 | 11 | — | 0230-area.js |
| revToggled | 16843 | 11 | — | 0230-area.js |
| revFailed | 16862 | 6 | — | 0230-area.js |
| revLit | 16868 | 1 | — | 0230-area.js |
| revTo3d | 16869 | 25 | — | 0230-area.js |
| revHint | 16896 | 13 | — | 0230-area.js |
| revReady | 16911 | 7 | — | 0230-area.js |
| buildShapes | 16922 | 27 | — | 0230-area.js |
| buildShapes2d | 16949 | 1 | — | 0230-area.js |
| drawShape2d | 16952 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16964 | 23 | — | 0230-area.js |
| areaG | 16987 | 1 | — | 0230-area.js |
| areaTyped | 16991 | 1 | — | 0230-area.js |
| areaPairChanged | 16992 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17064 | 16 | — | 0230-area.js |
| findCrossings | 17084 | 44 | — | 0230-area.js |
| crossingsOver | 17131 | 12 | — | 0230-area.js |
| short | 17144 | 1 | — | 0230-area.js |
| splitRoots | 17146 | 8 | — | 0230-area.js |
| computeArea | 17157 | 12 | — | 0230-area.js |
| areaNotDrawn | 17170 | 10 | — | 0230-area.js |
| areaKey | 17181 | 4 | — | 0230-area.js |
| showAreaMode | 17185 | 7 | — | 0230-area.js |
| setAreaMode | 17192 | 11 | — | 0230-area.js |
| revealArea | 17204 | 9 | — | 0230-area.js |
| computeAreaOnly | 17214 | 95 | — | 0230-area.js |
| seriesY | 17311 | 11 | — | 0230-area.js |
| drawArea | 17322 | 88 | — | 0230-area.js |
| fmtK | 17411 | 5 | — | 0230-area.js |
| revState | 17417 | 4 | — | 0230-area.js |
| revUndoable | 17421 | 12 | — | 0230-area.js |
| revRestore | 17433 | 7 | — | 0230-area.js |
| revOpen | 17441 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17460 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17461 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17463 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17468 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17480 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17483 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17496 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17511 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17560 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17567 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17574 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17585 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17608 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17629 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17643 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17653 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17657 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17712 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17714 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17860 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17887 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17978 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18124 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18156 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18169 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18185 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18186 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18188 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18200 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18213 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18220 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18224 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18235 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18441 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18458 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18624 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18642 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18645 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18669 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18689 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18696 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18721 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18734 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18800 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18913 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18948 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18961 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18991 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19013 | 1 | — | 0260-volume.js |
| shapeTo3d | 19015 | 7 | — | 0260-volume.js |
| buildVolume3d | 19022 | 146 | — | 0260-volume.js |
| volumeAuto | 19170 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19182 | 7 | — | 0260-volume.js |
| drawSphere | 19191 | 26 | — | 0260-volume.js |
| clearVolume | 19218 | 8 | — | 0260-volume.js |
| setVolumeShade | 19228 | 15 | — | 0260-volume.js |
| solidNow | 19251 | 7 | — | 0260-volume.js |
| showSolidValues | 19258 | 17 | — | 0260-volume.js |
| solidRefresh | 19276 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19281 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19288 | 30 | — | 0260-volume.js |
| volumeSetup | 19319 | 10 | — | 0260-volume.js |
| realRegion | 19339 | 10 | — | 0260-volume.js |
| findRealRegion | 19349 | 58 | — | 0260-volume.js |
| signChanges | 19408 | 9 | — | 0260-volume.js |
| polar | 19417 | 1 | — | 0260-volume.js |
| regionExpr | 19420 | 6 | — | 0260-volume.js |
| regionNumeric | 19428 | 10 | — | 0260-volume.js |
| regionDigits | 19439 | 1 | — | 0260-volume.js |
| regionExact | 19445 | 1 | — | 0260-volume.js |
| regionIntegral | 19448 | 8 | — | 0260-volume.js |
| aboutValue | 19457 | 1 | — | 0260-volume.js |
| computeVolume | 19460 | 32 | — | 0260-volume.js |
| encOffer | 19495 | 9 | — | 0260-volume.js |
| computeSurface | 19506 | 71 | — | 0260-volume.js |
| encD | 19600 | 1 | — | 0260-volume.js |
| encGrid | 19602 | 5 | — | 0260-volume.js |
| encParts | 19608 | 22 | — | 0260-volume.js |
| encEdge | 19632 | 14 | — | 0260-volume.js |
| nearSimples | 19647 | 12 | — | 0260-volume.js |
| nearSimple | 19659 | 1 | — | 0260-volume.js |
| shiftSq | 19661 | 1 | — | 0260-volume.js |
| encValues | 19663 | 1 | — | 0260-volume.js |
| encRound | 19665 | 39 | — | 0260-volume.js |
| encRect | 19706 | 33 | — | 0260-volume.js |
| encSum | 19741 | 28 | — | 0260-volume.js |
| encNumeric | 19771 | 6 | — | 0260-volume.js |
| encText | 19778 | 12 | — | 0260-volume.js |
| encExpr | 19792 | 13 | — | 0260-volume.js |
| encIntegral | 19807 | 20 | — | 0260-volume.js |
| encRegion | 19830 | 34 | — | 0260-volume.js |
| computeEnclosed | 19865 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19955 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19956 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19969 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19981 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20002 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20004 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20104 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20177 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20194 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20194 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20196 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20204 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20219 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20227 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20233 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20268 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20278 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20290 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20374 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20380 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20389 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20468 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20470 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20479 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20504 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20535 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20601 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20621 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20634 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20646 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20710 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20711 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20711 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20712 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20715 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20752 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20767 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20773 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20797 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20806 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20841 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20848 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20851 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20858 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20876 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20883 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20911 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20917 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20918 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21108 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21121 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21171 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21179 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21195 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21229 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21247 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21248 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21255 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21261 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21273 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21278 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21293 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21312 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21333 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21383 | 10 | — | 0290-3d-plot-1.js |
| labText | 21394 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21397 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21398 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21409 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21424 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21429 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21448 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21463 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21492 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21494 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21496 | 1 | — | 0290-3d-plot-1.js |
| digits | 21498 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21508 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21512 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21519 | 29 | — | 0290-3d-plot-1.js |
| digText | 21549 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21558 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21560 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21562 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21566 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21578 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21658 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21667 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21683 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21690 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21863 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21890 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21919 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21940 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21952 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21965 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21978 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22036 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22039 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22068 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22146 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22177 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22218 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22263 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22270 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22276 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22285 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22290 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22296 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22297 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22298 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22302 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22303 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22304 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22312 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22364 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22388 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22445 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22475 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22508 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22532 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22539 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22598 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22605 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22816 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22835 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22878 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22881 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22882 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22884 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22888 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22894 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23009 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23058 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23078 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23213 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23226 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23283 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23404 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23569 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23612 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23813 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23834 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23836 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23847 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23866 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23897 | 1 | — | 0310-3d-plot-3.js |
| pp | 23899 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23902 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23909 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23919 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23926 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23964 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24004 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24012 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24019 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24049 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24051 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24058 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24075 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24089 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24164 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24279 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24349 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24378 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24431 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24456 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24515 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24527 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24779 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24783 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25570 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25583 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25604 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25635 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25855 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25856 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25858 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25867 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25868 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25874 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25880 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25892 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25905 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25938 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25952 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25972 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25995 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26019 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26039 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26056 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26061 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26067 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26082 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26099 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26125 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26139 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26163 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26176 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26203 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26746 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26752 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26756 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26757 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26758 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26764 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26783 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26841 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26845 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26851 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26859 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26872 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27077 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27134 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27137 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27140 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27141 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27142 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27168 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27175 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27187 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27196 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27216 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27239 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27245 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27249 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27268 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27306 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27350 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27384 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27386 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27387 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27393 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27395 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27407 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27420 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27432 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27443 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27462 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27475 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27497 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27504 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27516 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27521 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27566 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27594 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27609 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27657 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27905 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27930 | 14 | — | 0380-user-definitions.js |
| noteNames | 27945 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27964 | 8 | — | 0380-user-definitions.js |
| noArgument | 27973 | 1 | — | 0380-user-definitions.js |
| savedForm | 27975 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27980 | 30 | — | 0380-user-definitions.js |
| renameDef | 28014 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28025 | 5 | — | 0380-user-definitions.js |
| defsNow | 28063 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28069 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28085 | 1 | — | 0380-user-definitions.js |
| openDefs | 28086 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28241 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28249 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28268 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28296 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28306 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28307 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28316 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28327 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28337 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28381 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28402 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28414 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28427 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28440 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28441 | 28 | — | 0400-history-search-selection.js |
| selKey | 28474 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28475 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28499 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28524 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28532 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28561 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28568 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28582 | 15 | — | 0400-history-search-selection.js |
| selMore | 28597 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28670 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28675 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28687 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28688 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28704 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28713 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28743 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28757 | 7 | — | 0410-memory-keys.js |
| showMemory | 28764 | 11 | — | 0410-memory-keys.js |
| memOp | 28781 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28800 | 1 | — | 0410-memory-keys.js |
| memRecall | 28809 | 3 | — | 0410-memory-keys.js |
| memAdd | 28814 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28884 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28898 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28915 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28920 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28937 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28947 | 5 | — | 0420-what-is-new.js |
| CARDS | 28954 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28962 | 5 | — | 0420-what-is-new.js |
| closeNews | 28969 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28970 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29014 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29037 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29038 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29041 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29052 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29054 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29082 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29088 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29096 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29101 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29110 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29160 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29162 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29178 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29188 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29198 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29206 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29208 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29229 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29251 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29269 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29278 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29295 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29298 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29304 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29313 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29323 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29334 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29359 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29363 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29370 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29391 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29392 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29406 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29412 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29418 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29433 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29537 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29544 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29572 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29578 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29587 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29594 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29601 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29607 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29612 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29617 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29618 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29619 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29628 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29633 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29644 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29651 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29675 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29678 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29695 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29726 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29736 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29741 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29744 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29747 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29751 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29762 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29781 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30003 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30020 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30022 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30030 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30034 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30041 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30050 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30057 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30064 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30087 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30088 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30092 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30104 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30118 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30180 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30213 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30300 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30313 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30350 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30352 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30354 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30357 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30364 | 1 | — | 0440-everyday-calculations.js |
| grown | 30367 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30369 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30448 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30450 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30489 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30496 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30499 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30501 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30501 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30503 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30520 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30538 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30542 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30601 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30611 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30621 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30719 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30793 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30842 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30919 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30963 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30973 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31033 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31040 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31042 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31064 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31070 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31116 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31131 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31135 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31141 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31147 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31194 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31210 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31212 | 5 | — | 0460-statistics-1.js |
| statNum | 31218 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31233 | 5 | — | 0460-statistics-1.js |
| statVal | 31242 | 4 | — | 0460-statistics-1.js |
| statPlain | 31254 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31265 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31277 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31289 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31302 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31309 | 4 | — | 0460-statistics-1.js |
| statMedian | 31319 | 1 | — | 0460-statistics-1.js |
| statSum | 31323 | 5 | — | 0460-statistics-1.js |
| statOne | 31329 | 17 | — | 0460-statistics-1.js |
| allSame | 31349 | 1 | — | 0460-statistics-1.js |
| statLine | 31352 | 17 | — | 0460-statistics-1.js |
| statR2 | 31371 | 10 | — | 0460-statistics-1.js |
| statModels | 31382 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31499 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31513 | 1 | — | 0460-statistics-1.js |
| notePut | 31514 | 1 | — | 0460-statistics-1.js |
| noteSum | 31515 | 1 | — | 0460-statistics-1.js |
| cellPut | 31518 | 1 | — | 0460-statistics-1.js |
| cellSum | 31519 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31520 | 21 | — | 0460-statistics-1.js |
| slipKey | 31569 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31571 | 155 | — | 0460-statistics-1.js |
| importDecode | 31743 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31761 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31782 | 7 | — | 0460-statistics-1.js |
| importParse | 31790 | 33 | — | 0460-statistics-1.js |
| importFailText | 31823 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31837 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31852 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31928 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31952 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31958 | 2 | — | 0460-statistics-1.js |
| noteWord | 31962 | 1 | — | 0460-statistics-1.js |
| noteUses | 31964 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31978 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32668 | 9 | — | 0470-statistics-2.js |
| DISTS | 32678 | 7 | — | 0470-statistics-2.js |
| distCheck | 32687 | 7 | — | 0470-statistics-2.js |
| distPdf | 32695 | 14 | — | 0470-statistics-2.js |
| distMoments | 32730 | 7 | — | 0470-statistics-2.js |
| distRange | 32737 | 8 | — | 0470-statistics-2.js |
| distExpr | 32751 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32766 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32786 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32829 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32857 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32873 | 8 | — | 0470-statistics-2.js |
| tickNum | 32881 | 1 | — | 0470-statistics-2.js |
| binStep | 32885 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32896 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32898 | 1 | — | 0470-statistics-2.js |
| statsNow | 32904 | 1 | — | 0470-statistics-2.js |
| statsWith | 32911 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32923 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32946 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32960 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33714 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33720 | 5 | — | 0470-statistics-2.js |
| unitKind | 33738 | 1 | — | 0470-statistics-2.js |
| convUnits | 33741 | 1 | — | 0470-statistics-2.js |
| unitShort | 33743 | 1 | — | 0470-statistics-2.js |
| unitName | 33745 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33747 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33748 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33750 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33752 | 4 | — | 0470-statistics-2.js |
| plainText | 33762 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33764 | 6 | — | 0470-statistics-2.js |
| currencySign | 33771 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33778 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33780 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33783 | 1 | — | 0470-statistics-2.js |
| unitParts | 33785 | 13 | — | 0470-statistics-2.js |
| unitWords | 33799 | 1 | — | 0470-statistics-2.js |
| unitFind | 33801 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33823 | 33 | — | 0470-statistics-2.js |
| openConverter | 33858 | 5 | — | 0470-statistics-2.js |
| convertPane | 33870 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33877 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34341 | 1 | — | 0480-tools-1.js |
| toolMatches | 34342 | 6 | — | 0480-tools-1.js |
| toolTexts | 34353 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34366 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34375 | 4 | — | 0480-tools-1.js |
| toolMoment | 34384 | 1 | — | 0480-tools-1.js |
| toolCopy | 34385 | 1 | — | 0480-tools-1.js |
| toolKeep | 34386 | 1 | — | 0480-tools-1.js |
| toolMemo | 34388 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34389 | 1 | — | 0480-tools-1.js |
| itApi | 34390 | 8 | — | 0480-tools-1.js |
| loadCAD | 34399 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34405 | 4 | — | 0480-tools-1.js |
| cadApi | 34409 | 12 | — | 0480-tools-1.js |
| openCAD | 34421 | 4 | — | 0480-tools-1.js |
| pickCad | 34427 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34452 | 8 | — | 0480-tools-1.js |
| cadArrived | 34460 | 26 | — | 0480-tools-1.js |
| loadAR | 34487 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34490 | 4 | — | 0480-tools-1.js |
| arApi | 34496 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34503 | 3 | — | 0480-tools-1.js |
| loadTech | 34509 | 4 | — | 0480-tools-1.js |
| jsonOf | 34513 | 1 | — | 0480-tools-1.js |
| techApi | 34514 | 23 | — | 0480-tools-1.js |
| openTech | 34537 | 3 | — | 0480-tools-1.js |
| openToolLine | 34541 | 1 | — | 0480-tools-1.js |
| itKindOf | 34546 | 17 | — | 0480-tools-1.js |
| itWork | 34563 | 4 | — | 0480-tools-1.js |
| itPreview | 34568 | 8 | — | 0480-tools-1.js |
| itCommit | 34577 | 13 | — | 0480-tools-1.js |
| updateItBand | 34593 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34609 | 3 | — | 0480-tools-1.js |
| useTool | 34612 | 11 | — | 0480-tools-1.js |
| toolRow | 34623 | 5 | — | 0480-tools-1.js |
| openTools | 34628 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34694 | 2 | — | 0480-tools-1.js |
| PV | 34697 | 23 | — | 0480-tools-1.js |
| PHYS | 34722 | 146 | — | 0480-tools-1.js |
| typedSig | 34870 | 8 | — | 0480-tools-1.js |
| sigRound | 34882 | 17 | — | 0480-tools-1.js |
| unitShow | 34900 | 1 | — | 0480-tools-1.js |
| supNum | 34901 | 1 | — | 0480-tools-1.js |
| unitDim | 34904 | 8 | — | 0480-tools-1.js |
| closedExpr | 34915 | 1 | — | 0480-tools-1.js |
| physValue | 34916 | 16 | — | 0480-tools-1.js |
| physParse | 34933 | 6 | — | 0480-tools-1.js |
| physAsk | 34952 | 1 | — | 0480-tools-1.js |
| physGate | 34954 | 21 | — | 0480-tools-1.js |
| physSolve | 34975 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35027 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35224 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35225 | 1 | — | 0480-tools-1.js |
| prRng | 35228 | 5 | — | 0480-tools-1.js |
| prGcd | 35233 | 1 | — | 0480-tools-1.js |
| prQ | 35234 | 1 | — | 0480-tools-1.js |
| prQtext | 35235 | 1 | — | 0480-tools-1.js |
| prPoly | 35238 | 9 | — | 0480-tools-1.js |
| prMake | 35248 | 75 | — | 0480-tools-1.js |
| prSteps | 35324 | 1 | — | 0480-tools-1.js |
| prAsk | 35325 | 6 | — | 0480-tools-1.js |
| prAnswer | 35332 | 8 | — | 0480-tools-1.js |
| prParts | 35341 | 7 | — | 0480-tools-1.js |
| prJudge | 35349 | 23 | — | 0480-tools-1.js |
| prHint | 35373 | 11 | — | 0480-tools-1.js |
| prRedo | 35384 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35385 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35386 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35390 | 2 | — | 0480-tools-1.js |
| prIsIT | 35392 | 1 | — | 0480-tools-1.js |
| prSub | 35393 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35394 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35395 | 76 | — | 0480-tools-1.js |
| prAskIT | 35471 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35497 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35509 | 18 | — | 0480-tools-1.js |
| prHintIT | 35528 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35556 | 32 | — | 0480-tools-1.js |
| itGoName | 35704 | 6 | — | 0490-tools-2.js |
| itGo | 35710 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35715 | 23 | — | 0490-tools-2.js |
| openITIndex | 35738 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35752 | 13 | — | 0490-tools-2.js |
| prPrint | 35765 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35775 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35885 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35969 | 1 | — | 0490-tools-2.js |
| cardOf | 35978 | 1 | — | 0490-tools-2.js |
| levelName | 35979 | 1 | — | 0490-tools-2.js |
| openLearn | 35980 | 30 | — | 0490-tools-2.js |
| cardGraph | 36011 | 37 | — | 0490-tools-2.js |
| cardExample | 36052 | 18 | — | 0490-tools-2.js |
| cardSection | 36070 | 1 | — | 0490-tools-2.js |
| symLearned | 36087 | 1 | — | 0490-tools-2.js |
| symDictInto | 36088 | 25 | — | 0490-tools-2.js |
| symExample | 36117 | 7 | — | 0490-tools-2.js |
| symSlider | 36125 | 28 | — | 0490-tools-2.js |
| openSymCard | 36154 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36181 | 33 | — | 0490-tools-2.js |
| openCard | 36215 | 34 | — | 0490-tools-2.js |
| autoArgs | 36250 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36251 | 27 | — | 0490-tools-2.js |
| keyWhere | 36282 | 8 | — | 0490-tools-2.js |
| howShown | 36290 | 1 | — | 0490-tools-2.js |
| howGo | 36291 | 1 | — | 0490-tools-2.js |
| howRow | 36292 | 9 | — | 0490-tools-2.js |
| cardForLine | 36302 | 24 | — | 0490-tools-2.js |
| cardKeys | 36327 | 1 | — | 0490-tools-2.js |
| cardHow | 36332 | 7 | — | 0490-tools-2.js |
| lsE | 36340 | 1 | — | 0490-tools-2.js |
| lsS | 36341 | 1 | — | 0490-tools-2.js |
| ownText | 36343 | 1 | — | 0490-tools-2.js |
| lessonFill | 36354 | 10 | — | 0490-tools-2.js |
| prHow | 36366 | 1 | — | 0490-tools-2.js |
| unitSheet | 36369 | 10 | — | 0490-tools-2.js |
| newestLine | 36382 | 1 | — | 0490-tools-2.js |
| openToolId | 36383 | 1 | — | 0490-tools-2.js |
| open3dTry | 36384 | 7 | — | 0490-tools-2.js |
| needLine | 36391 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36392 | 36 | — | 0490-tools-2.js |
| openAppCard | 36428 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36447 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36452 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36460 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36472 | 8 | — | 0500-lists.js |
| openLists | 36480 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36504 | 2 | — | 0510-result-actions.js |
| copyActs | 36506 | 1 | — | 0510-result-actions.js |
| valueSheet | 36507 | 6 | — | 0510-result-actions.js |
| resultSheet | 36521 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36534 | 7 | — | 0510-result-actions.js |
| keepResult | 36549 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36559 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36735 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36943 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36985 | 1 | — | 0520-settings.js |
| updateChips | 36986 | 12 | — | 0520-settings.js |
| fitBar | 37006 | 6 | — | 0520-settings.js |
| fitEntry | 37031 | 27 | — | 0520-settings.js |
| fieldInSight | 37060 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37070 | 10 | — | 0520-settings.js |
| precisionOther | 37081 | 6 | — | 0520-settings.js |
| cycle | 37087 | 7 | — | 0520-settings.js |
| quickNow | 37098 | 1 | — | 0520-settings.js |
| quickSheet | 37099 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37121 | 6 | — | 0520-settings.js |
| saveSettings | 37132 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37150 | 5 | — | 0530-about.js |
| shareApp | 37156 | 6 | — | 0530-about.js |
| sendFeedback | 37164 | 9 | — | 0530-about.js |
| openAbout | 37173 | 53 | — | 0530-about.js |
| loadLicenses | 37227 | 10 | — | 0530-about.js |
| openLicenses | 37237 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37266 | 1 | — | 0540-pro.js |
| proPrompt | 37272 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37309 | 5 | — | 0540-pro.js |
| openTerms | 37317 | 1 | — | 0540-pro.js |
| cautionLine | 37323 | 4 | — | 0540-pro.js |
| joinSentences | 37328 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37333 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37345 | 1 | — | 0540-pro.js |
| PRO_LINE | 37347 | 24 | — | 0540-pro.js |
| PRO_INFO | 37372 | 32 | — | 0540-pro.js |
| proFeatures | 37408 | 7 | — | 0540-pro.js |
| proIco | 37438 | 6 | — | 0540-pro.js |
| freeFeatures | 37445 | 6 | — | 0540-pro.js |
| openPro | 37451 | 7 | — | 0540-pro.js |
| proStrip | 37462 | 18 | — | 0540-pro.js |
| fillPro | 37480 | 78 | — | 0540-pro.js |
| buyPro | 37558 | 4 | — | 0540-pro.js |
| restorePro | 37562 | 5 | — | 0540-pro.js |
| proChanged | 37568 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37584 | 30 | — | 0550-export.js |
| plainNumber | 37619 | 4 | — | 0550-export.js |
| clearHistImport | 37631 | 4 | histImport | 0550-export.js |
| importHistory | 37635 | 6 | histImport | 0550-export.js |
| csvContext | 37656 | 6 | — | 0550-export.js |
| readContext | 37662 | 13 | — | 0550-export.js |
| mapSnapshot | 37675 | 1 | — | 0550-export.js |
| fitFormOk | 37680 | 1 | — | 0550-export.js |
| histArith | 37681 | 1 | — | 0550-export.js |
| histValueOk | 37682 | 1 | — | 0550-export.js |
| saysExact | 37685 | 1 | — | 0550-export.js |
| keptValueOk | 37686 | 1 | — | 0550-export.js |
| histDec | 37694 | 1 | — | 0550-export.js |
| histKindCell | 37702 | 1 | — | 0550-export.js |
| histValueCell | 37710 | 1 | — | 0550-export.js |
| histSolFits | 37713 | 9 | — | 0550-export.js |
| histValueFits | 37725 | 21 | — | 0550-export.js |
| histToolFromFile | 37750 | 15 | — | 0550-export.js |
| exprForm | 37769 | 1 | — | 0550-export.js |
| histKeyExpr | 37770 | 1 | — | 0550-export.js |
| histFromComma | 37772 | 7 | — | 0550-export.js |
| histFromFile | 37783 | 6 | — | 0550-export.js |
| histExprFromFile | 37792 | 4 | — | 0550-export.js |
| histMinute | 37798 | 1 | — | 0550-export.js |
| histFileSame | 37811 | 23 | — | 0550-export.js |
| histAnswerKey | 37837 | 6 | — | 0550-export.js |
| histSameLine | 37846 | 2 | — | 0550-export.js |
| renumberRead | 37852 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37867 | 6 | — | 0550-export.js |
| parseHistoryFile | 37874 | 98 | — | 0550-export.js |
| histCsvKey | 37997 | 1 | — | 0550-export.js |
| readHistoryFile | 38006 | 85 | histPinned | 0550-export.js |
| historyFileText | 38095 | 1 | — | 0550-export.js |
| exportHistory | 38098 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38122 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38127 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38135 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38145 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38151 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38160 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38178 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38208 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38231 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38243 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38254 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38292 | 7 | — | 0570-back-pause.js |
| resetKeys | 38303 | 5 | — | 0570-back-pause.js |
| resetSheet | 38308 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38333 | 12 | — | 0570-back-pause.js |
| undoReady | 38347 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38351 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38353 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38356 | 7 | — | 0570-back-pause.js |
| resetAll | 38363 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38393 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38402 | 23 | — | 0570-back-pause.js |
| defsOf | 38425 | 1 | — | 0570-back-pause.js |
| namesGone | 38427 | 10 | — | 0570-back-pause.js |
| putBackLater | 38440 | 7 | — | 0570-back-pause.js |
| lostSheet | 38449 | 10 | — | 0570-back-pause.js |
| resetUndo | 38459 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38520 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38529 | 4 | — | 0570-back-pause.js |
| plainObj | 38533 | 1 | — | 0570-back-pause.js |
| keptInner | 38535 | 1 | — | 0570-back-pause.js |
| nameOk | 38537 | 1 | — | 0570-back-pause.js |
| textOk | 38538 | 1 | — | 0570-back-pause.js |
| defVarOk | 38539 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38540 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38543 | 2 | — | 0570-back-pause.js |
| backupValue | 38546 | 57 | — | 0570-back-pause.js |
| backupCheck | 38606 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38655 | 4 | — | 0570-back-pause.js |
| utf8Size | 38680 | 10 | — | 0570-back-pause.js |
| megabytes | 38690 | 1 | — | 0570-back-pause.js |
| groupedInt | 38691 | 1 | — | 0570-back-pause.js |
| backupOver | 38693 | 35 | — | 0570-back-pause.js |
| backupData | 38729 | 24 | — | 0570-back-pause.js |
| backupExport | 38753 | 31 | — | 0570-back-pause.js |
| backupSaved | 38785 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38799 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38817 | 13 | — | 0570-back-pause.js |
| backupArrived | 38831 | 7 | — | 0570-back-pause.js |
| backupSheet | 38839 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38869 | 1 | — | 0570-back-pause.js |
| defineEach | 38871 | 13 | — | 0570-back-pause.js |
| backupApply | 38884 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38935 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38936 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38969 | 3 | — | 0580-boot.js |
| activeSkin | 38972 | 1 | — | 0580-boot.js |
| skinFace | 38974 | 6 | — | 0580-boot.js |
| openSettingAt | 38981 | 8 | — | 0580-boot.js |
| openThemes | 38990 | 5 | — | 0580-boot.js |
| closeSkinTip | 39000 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39001 | 21 | skinTip | 0580-boot.js |
| tellBars | 39025 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39035 | 7 | — | 0580-boot.js |
| addKeyHint | 39043 | 4 | — | 0580-boot.js |
| syncKeyHints | 39047 | 6 | — | 0580-boot.js |
| fitKeyHints | 39055 | 13 | — | 0580-boot.js |
| applyTheme | 39069 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39100 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39125 | 19 | — | 0580-boot.js |
| chooseLanguage | 39147 | 5 | — | 0580-boot.js |
| langAutoLabel | 39153 | 5 | — | 0580-boot.js |
| langAutoNote | 39158 | 1 | — | 0580-boot.js |
| setLanguage | 39159 | 25 | — | 0580-boot.js |
| laterScript | 39212 | 12 | — | 0580-boot.js |
| holdTaps | 39225 | 8 | — | 0580-boot.js |
| boot | 39233 | 33 | — | 0580-boot.js |
| startupMark | 39271 | 8 | — | 0580-boot.js |
| startTimes | 39280 | 6 | — | 0580-boot.js |
| startEngine | 39286 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39330 | 7 | — | 0580-boot.js |
