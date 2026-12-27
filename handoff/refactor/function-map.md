# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,364、ページの関数の一番上の関数 1,808、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24786 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32963 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31981 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26206 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5766 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33880 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24530 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27660 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29784 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14855 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36738 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18238 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26875 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23615 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9740 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20921 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35030 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22608 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21693 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18461 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12258 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23407 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31574 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28089 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19025 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34725 | 146 | tools | 0480-tools-1.js |
| revShells | 17717 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17981 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5063 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15559 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12428 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1892 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2887 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1713 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11482 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1899 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2392 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28270 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8855 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2854 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28383 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31853 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1896 | 57 | 2 | keepLine, releaseKept |
| histSel | 1873 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1901 | 8 | 2 | liveCell, liveCellOff |
| page | 2183 | 8 | 2 | setPage, settingsChanged |
| sugData | 13597 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1875 | 5 | 2 | memAdd, memOp |
| backupTip | 38937 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1873 | 4 | 2 | closeNews, showNews |
| fromBand | 1902 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5688 | 4 | 2 | commit, commitWork |
| stopping | 5688 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39002 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1873 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1901 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1972 | 2 | 2 | autoFold, foldKeys |
| refitT | 867 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 953 | 1 | 2 | openSettings, saveSettings |
| livePending | 1900 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3608 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5688 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12917 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13597 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37631 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38245 | 1 | 2 | fileSaved, saveText |
| S | 918 | 81 | 1 | openSettings |
| NF | 985 | 46 | 1 | applyNumFmt |
| commaMode | 985 | 30 | 1 | applyNumFmt |
| engineReady | 3608 | 11 | 1 | startEngine |
| ansNos | 1731 | 10 | 1 | setAnsNos |
| PRO | 1271 | 6 | 1 | proChanged |
| dualKeys | 2392 | 6 | 1 | applyDualKeys |
| keysFolded | 2436 | 6 | 1 | foldKeys |
| rpnKeys | 2347 | 5 | 1 | buildKeypad |
| histTouching | 1915 | 4 | 1 | histTouchEnd |
| digitsSeen | 29200 | 4 | 1 | digitsMark |
| histReveal | 1905 | 3 | 1 | revealHistLine |
| pinch | 2032 | 3 | 1 | bindPinch |
| engineName | 37143 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1900 | 2 | 1 | showPreview |
| progEl | 2564 | 2 | 1 | progBand |
| rpnEl | 2764 | 2 | 1 | rpnPaint |
| previewTimer | 3608 | 2 | 1 | exprChanged |
| busyTimer | 5688 | 2 | 1 | commitWork |
| flashTimer | 6059 | 2 | 1 | flashRecorded |
| iRad | 15970 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3574 | 24 | — | 0090-elements-2.js |
| normalizeField | 3598 | 7 | — | 0090-elements-2.js |
| noteField | 3615 | 9 | — | 0090-elements-2.js |
| stepField | 3624 | 13 | — | 0090-elements-2.js |
| syncTyping | 3639 | 1 | — | 0090-elements-2.js |
| exprChanged | 3640 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3661 | 1 | — | 0090-elements-2.js |
| asRead | 3662 | 1 | — | 0090-elements-2.js |
| treeProblem | 3664 | 23 | — | 0090-elements-2.js |
| isOpen | 3688 | 1 | — | 0090-elements-2.js |
| updateMathView | 3692 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3725 | 9 | — | 0090-elements-2.js |
| mathMarks | 3737 | 9 | — | 0090-elements-2.js |
| naturalSource | 3752 | 8 | — | 0090-elements-2.js |
| revealAt | 3760 | 10 | — | 0090-elements-2.js |
| revealIn | 3771 | 5 | — | 0090-elements-2.js |
| inputNotes | 3822 | 72 | — | 0090-elements-2.js |
| withNotes | 3896 | 10 | — | 0090-elements-2.js |
| previewFor | 3908 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3933 | 9 | — | 0090-elements-2.js |
| previewRefs | 3945 | 9 | — | 0090-elements-2.js |
| stopPreview | 3956 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3957 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3996 | 17 | — | 0090-elements-2.js |
| resultOf | 4015 | 1 | — | 0090-elements-2.js |
| shownText | 4016 | 6 | — | 0090-elements-2.js |
| displayResult | 4022 | 7 | — | 0090-elements-2.js |
| typedAgain | 4033 | 5 | — | 0090-elements-2.js |
| copyResultText | 4038 | 5 | — | 0090-elements-2.js |
| latexOf | 4046 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4080 | 20 | — | 0090-elements-2.js |
| ungroupText | 4102 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4108 | 4 | — | 0090-elements-2.js |
| resultText | 4112 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4123 | 40 | — | 0090-elements-2.js |
| supText | 4176 | 1 | — | 0090-elements-2.js |
| topApprox | 4178 | 13 | — | 0090-elements-2.js |
| answerWords | 4194 | 6 | — | 0090-elements-2.js |
| resultLines | 4201 | 7 | — | 0090-elements-2.js |
| hasUnits | 4209 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4217 | 7 | — | 0090-elements-2.js |
| numberNodes | 4227 | 41 | — | 0090-elements-2.js |
| plainInto | 4269 | 14 | — | 0090-elements-2.js |
| groupText | 4289 | 14 | — | 0090-elements-2.js |
| mathWords | 4307 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4371 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4402 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4439 | 7 | — | 0090-elements-2.js |
| showResult | 4446 | 20 | — | 0090-elements-2.js |
| showReply | 4466 | 1 | — | 0090-elements-2.js |
| fitLines | 4469 | 34 | — | 0090-elements-2.js |
| isMathWord | 4506 | 1 | — | 0090-elements-2.js |
| mathResult | 4509 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4720 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4721 | 6 | — | 0090-elements-2.js |
| argName | 4807 | 8 | — | 0090-elements-2.js |
| argNames | 4815 | 1 | — | 0090-elements-2.js |
| kindText | 4816 | 7 | — | 0090-elements-2.js |
| localMessage | 4825 | 16 | — | 0090-elements-2.js |
| sayable | 4849 | 1 | — | 0090-elements-2.js |
| POLE | 4850 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4851 | 1 | — | 0090-elements-2.js |
| typedCall | 4853 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4857 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4868 | 1 | — | 0100-giac-1.js |
| casKind | 4872 | 4 | — | 0100-giac-1.js |
| lateReply | 4876 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4878 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4891 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4892 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4902 | 7 | — | 0100-giac-1.js |
| casHint | 4910 | 13 | — | 0100-giac-1.js |
| casLoad | 4926 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4930 | 9 | — | 0100-giac-1.js |
| casFailText | 4941 | 1 | — | 0100-giac-1.js |
| casPlain | 4948 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4949 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4954 | 6 | — | 0100-giac-1.js |
| casChecks | 4963 | 1 | — | 0100-giac-1.js |
| casSame | 4964 | 1 | — | 0100-giac-1.js |
| casClose | 4964 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4965 | 1 | — | 0100-giac-1.js |
| casCheck | 4965 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4972 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5002 | 21 | — | 0100-giac-1.js |
| casAngled | 5028 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5034 | 16 | — | 0100-giac-1.js |
| casSigned | 5053 | 9 | — | 0100-giac-1.js |
| casTry | 5063 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5211 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5234 | 66 | — | 0100-giac-1.js |
| whyNone | 5301 | 6 | — | 0100-giac-1.js |
| topArgs | 5308 | 10 | — | 0100-giac-1.js |
| orderNote | 5320 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5323 | 1 | — | 0100-giac-1.js |
| engineForm | 5324 | 1 | — | 0100-giac-1.js |
| exactAgain | 5335 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5346 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5384 | 15 | — | 0100-giac-1.js |
| quantityName | 5399 | 1 | — | 0100-giac-1.js |
| dimText | 5401 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5413 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5423 | 11 | — | 0100-giac-1.js |
| targetOf | 5435 | 19 | — | 0100-giac-1.js |
| dimSum | 5455 | 1 | — | 0100-giac-1.js |
| powersOf | 5456 | 1 | — | 0100-giac-1.js |
| sourceOf | 5458 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5477 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5478 | 1 | — | 0100-giac-1.js |
| otherKind | 5479 | 1 | — | 0100-giac-1.js |
| nearKind | 5482 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5538 | 25 | — | 0100-giac-1.js |
| showPreview | 5571 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5583 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5584 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5585 | 39 | — | 0100-giac-1.js |
| inchHint | 5627 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5641 | 1 | — | 0100-giac-1.js |
| symbolNote | 5644 | 21 | — | 0100-giac-1.js |
| inNote | 5666 | 4 | — | 0100-giac-1.js |
| inchNote | 5670 | 10 | — | 0100-giac-1.js |
| cutMessage | 5681 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5703 | 1 | — | 0100-giac-1.js |
| fieldStep | 5704 | 1 | — | 0100-giac-1.js |
| later | 5705 | 1 | — | 0100-giac-1.js |
| waits | 5706 | 1 | — | 0100-giac-1.js |
| commit | 5727 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5746 | 5 | — | 0100-giac-1.js |
| unanswered | 5753 | 7 | — | 0100-giac-1.js |
| exactCame | 5763 | 3 | — | 0100-giac-1.js |
| commitWork | 5766 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6051 | 1 | — | 0100-giac-1.js |
| keptStale | 6052 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6056 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6060 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6070 | 12 | — | 0100-giac-1.js |
| keepLine | 6082 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6123 | 20 | — | 0100-giac-1.js |
| releaseKept | 6145 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6177 | 1 | — | 0100-giac-1.js |
| keptCut | 6184 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6235 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6260 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6293 | 16 | — | 0100-giac-1.js |
| definitionKept | 6311 | 23 | — | 0100-giac-1.js |
| definitionMade | 6334 | 11 | — | 0100-giac-1.js |
| setInput | 6345 | 12 | — | 0100-giac-1.js |
| hasAns | 6363 | 1 | — | 0110-giac-2.js |
| ansResolved | 6364 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6385 | 7 | — | 0110-giac-2.js |
| announce | 6417 | 7 | — | 0110-giac-2.js |
| formBoxes | 6450 | 1 | — | 0110-giac-2.js |
| cfRow | 6452 | 1 | — | 0110-giac-2.js |
| cfCol | 6453 | 1 | — | 0110-giac-2.js |
| cfOp | 6454 | 1 | — | 0110-giac-2.js |
| cfBig | 6455 | 1 | — | 0110-giac-2.js |
| cfT | 6456 | 1 | — | 0110-giac-2.js |
| cfLbl | 6457 | 1 | — | 0110-giac-2.js |
| textWidth | 6557 | 1 | — | 0110-giac-2.js |
| cfTeX | 6559 | 1 | — | 0110-giac-2.js |
| renderTeX | 6560 | 4 | — | 0110-giac-2.js |
| scanBox | 6568 | 11 | — | 0110-giac-2.js |
| boxText | 6580 | 5 | — | 0110-giac-2.js |
| asUnknown | 6588 | 5 | — | 0110-giac-2.js |
| formUnknown | 6596 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6598 | 9 | — | 0110-giac-2.js |
| formVar | 6608 | 5 | — | 0110-giac-2.js |
| formValue | 6613 | 10 | — | 0110-giac-2.js |
| eqNames | 6624 | 4 | — | 0110-giac-2.js |
| countEq | 6628 | 1 | — | 0110-giac-2.js |
| formProblems | 6630 | 36 | — | 0110-giac-2.js |
| formMissing | 6667 | 9 | — | 0110-giac-2.js |
| openForm | 6677 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6800 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6862 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6886 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6936 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6940 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6975 | 7 | — | 0110-giac-2.js |
| showCellPos | 6982 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6987 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7016 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7026 | 1 | — | 0110-giac-2.js |
| buildEquations | 7027 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7061 | 2 | — | 0110-giac-2.js |
| removeEquation | 7063 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7074 | 6 | — | 0110-giac-2.js |
| eqSide | 7081 | 5 | — | 0110-giac-2.js |
| solveExpr | 7086 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7100 | 4 | — | 0110-giac-2.js |
| closeForm | 7104 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7116 | 4 | — | 0110-giac-2.js |
| focusBox | 7123 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7132 | 11 | — | 0110-giac-2.js |
| formEnter | 7146 | 17 | — | 0110-giac-2.js |
| formChanged | 7163 | 68 | — | 0110-giac-2.js |
| revealResult | 7235 | 14 | — | 0110-giac-2.js |
| formInsert | 7250 | 17 | — | 0110-giac-2.js |
| formCalculate | 7267 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7300 | 8 | — | 0110-giac-2.js |
| formRestore | 7308 | 8 | — | 0110-giac-2.js |
| formRemember | 7317 | 19 | — | 0110-giac-2.js |
| keepDraft | 7339 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7344 | 5 | — | 0110-giac-2.js |
| formStep | 7350 | 14 | — | 0110-giac-2.js |
| formClear | 7364 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7375 | 23 | — | 0110-giac-2.js |
| matrixCells | 7399 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7409 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7422 | 8 | — | 0110-giac-2.js |
| tableIn | 7439 | 18 | — | 0110-giac-2.js |
| splitRow | 7457 | 1 | — | 0110-giac-2.js |
| pasteValue | 7473 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7481 | 10 | — | 0110-giac-2.js |
| pastedValues | 7492 | 7 | — | 0110-giac-2.js |
| pastedCells | 7500 | 8 | — | 0110-giac-2.js |
| pasteText | 7510 | 6 | — | 0110-giac-2.js |
| clipApi | 7519 | 1 | — | 0110-giac-2.js |
| clipShow | 7522 | 4 | — | 0110-giac-2.js |
| clipLook | 7526 | 8 | — | 0110-giac-2.js |
| clipPaste | 7534 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7547 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7616 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7625 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7654 | 27 | — | 0110-giac-2.js |
| parseBlock | 7682 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7696 | 21 | — | 0110-giac-2.js |
| formPaste | 7717 | 28 | — | 0110-giac-2.js |
| splitTop | 7747 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7758 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7801 | 9 | — | 0110-giac-2.js |
| hasX | 7816 | 1 | — | 0110-giac-2.js |
| r6 | 7817 | 1 | — | 0110-giac-2.js |
| eqVars | 7818 | 4 | — | 0110-giac-2.js |
| formGraphable | 7822 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7842 | 12 | — | 0110-giac-2.js |
| around | 7854 | 1 | — | 0110-giac-2.js |
| pairText | 7856 | 1 | — | 0110-giac-2.js |
| formGraph | 7857 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7941 | 11 | — | 0120-giac-3.js |
| plotSystem | 7953 | 15 | — | 0120-giac-3.js |
| matrixRows | 7979 | 15 | — | 0120-giac-3.js |
| graphRoute | 7994 | 39 | — | 0120-giac-3.js |
| graphOf | 8033 | 23 | — | 0120-giac-3.js |
| graphLabel | 8057 | 2 | — | 0120-giac-3.js |
| plottable | 8064 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8073 | 1 | — | 0120-giac-3.js |
| beforeClose | 8075 | 4 | — | 0120-giac-3.js |
| selectBox | 8081 | 17 | — | 0120-giac-3.js |
| firstPart | 8100 | 1 | — | 0120-giac-3.js |
| referenceParts | 8114 | 1 | — | 0120-giac-3.js |
| referenceText | 8115 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8116 | 1 | — | 0120-giac-3.js |
| lineRefs | 8118 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8119 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8146 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8168 | 1 | — | 0120-giac-3.js |
| asValue | 8171 | 1 | — | 0120-giac-3.js |
| refsPut | 8173 | 23 | — | 0120-giac-3.js |
| putAns | 8202 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8213 | 1 | — | 0120-giac-3.js |
| isOwnName | 8224 | 1 | — | 0120-giac-3.js |
| ansApart | 8225 | 1 | — | 0120-giac-3.js |
| ansFixed | 8226 | 12 | — | 0120-giac-3.js |
| ansNot | 8238 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8252 | 1 | — | 0120-giac-3.js |
| hasConstant | 8285 | 4 | — | 0120-giac-3.js |
| rowValue | 8290 | 9 | — | 0120-giac-3.js |
| insertText | 8303 | 1 | — | 0120-giac-3.js |
| wrapValue | 8304 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8307 | 7 | — | 0120-giac-3.js |
| roundHowText | 8315 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8321 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8327 | 1 | — | 0120-giac-3.js |
| sureZeros | 8332 | 5 | — | 0120-giac-3.js |
| farFrom | 8338 | 8 | — | 0120-giac-3.js |
| halfUlp | 8347 | 1 | — | 0120-giac-3.js |
| keptValue | 8355 | 11 | — | 0120-giac-3.js |
| applyUnc | 8368 | 1 | — | 0120-giac-3.js |
| settlePM | 8373 | 1 | — | 0120-giac-3.js |
| settleUnc | 8378 | 24 | — | 0120-giac-3.js |
| pmRight | 8419 | 1 | — | 0120-giac-3.js |
| lossKind | 8420 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8435 | 1 | — | 0120-giac-3.js |
| lossFound | 8439 | 18 | — | 0120-giac-3.js |
| settleLoss | 8459 | 35 | — | 0120-giac-3.js |
| lossPreview | 8496 | 6 | — | 0120-giac-3.js |
| decParts | 8504 | 1 | — | 0120-giac-3.js |
| sigDigits | 8506 | 1 | — | 0120-giac-3.js |
| roundSig | 8508 | 1 | — | 0120-giac-3.js |
| decAgree | 8510 | 1 | — | 0120-giac-3.js |
| curPrecision | 8512 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8516 | 1 | — | 0120-giac-3.js |
| ansBack | 8532 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8550 | 1 | — | 0120-giac-3.js |
| bigGet | 8556 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8559 | 1 | — | 0120-giac-3.js |
| bigTried | 8560 | 1 | — | 0120-giac-3.js |
| hpGet | 8561 | 1 | — | 0120-giac-3.js |
| selUnc | 8565 | 5 | — | 0120-giac-3.js |
| lineUsable | 8571 | 1 | — | 0120-giac-3.js |
| refApprox | 8573 | 7 | — | 0120-giac-3.js |
| refineRefs | 8584 | 36 | — | 0120-giac-3.js |
| askExact | 8630 | 8 | — | 0120-giac-3.js |
| askValue | 8638 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8654 | 23 | — | 0120-giac-3.js |
| knowSure | 8679 | 26 | — | 0120-giac-3.js |
| sureRefs | 8706 | 6 | — | 0120-giac-3.js |
| lineAgain | 8717 | 1 | — | 0120-giac-3.js |
| ungrouped | 8718 | 1 | — | 0120-giac-3.js |
| bigExact | 8719 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8760 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8772 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8778 | 4 | — | 0120-giac-3.js |
| insertResult | 8783 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8822 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8831 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8833 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8839 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8840 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8848 | 1 | — | 0120-giac-3.js |
| renderHistory | 8856 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8895 | 4 | — | 0120-giac-3.js |
| drawOlder | 8899 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8914 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8918 | 12 | — | 0120-giac-3.js |
| historyItem | 8931 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8994 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9020 | 16 | — | 0120-giac-3.js |
| oneItems | 9043 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9044 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9045 | 11 | — | 0120-giac-3.js |
| oneLines | 9056 | 14 | — | 0120-giac-3.js |
| edgeFade | 9072 | 6 | — | 0120-giac-3.js |
| fadeSel | 9082 | 1 | — | 0120-giac-3.js |
| fadesIn | 9083 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9096 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9108 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9139 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9191 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9192 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9200 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9235 | 1 | — | 0120-giac-3.js |
| historyMenu | 9236 | 93 | — | 0120-giac-3.js |
| functionOfX | 9332 | 8 | — | 0120-giac-3.js |
| outerParens | 9341 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9360 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9419 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9429 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9439 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9452 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9457 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9469 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9471 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9484 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9487 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9507 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9513 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9514 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9521 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9551 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9552 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9556 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9574 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9692 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9740 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9931 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9993 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10028 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10049 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11163 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11177 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11186 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11187 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11204 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11209 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11221 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11231 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11293 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11333 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11466 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11508 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11515 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11516 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11528 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11529 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11530 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11531 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11537 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11563 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11577 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11584 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11600 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11669 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11711 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11720 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11729 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11738 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11748 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11764 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11772 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11778 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11794 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11799 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11811 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11812 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11814 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11817 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11823 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11836 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11837 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11839 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11846 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11867 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11878 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11883 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11904 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11914 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11924 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11931 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11939 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11940 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11989 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11993 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12003 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12052 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12070 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12071 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12072 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12073 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12076 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12081 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12088 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12091 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12104 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12106 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12117 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12125 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12153 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12155 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12169 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12219 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12233 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12240 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12241 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12253 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12258 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12420 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12430 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12448 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12457 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12478 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12484 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12505 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12511 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12521 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12536 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12568 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12573 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12612 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12642 | 4 | — | 0150-a-line-of-the.js |
| layers | 12646 | 17 | — | 0150-a-line-of-the.js |
| panel | 12665 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12710 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12785 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12793 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12810 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12861 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12891 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12918 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12923 | 14 | — | 0160-examples.js |
| runStarter | 12937 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12947 | 1 | — | 0160-examples.js |
| useExample | 13089 | 4 | — | 0160-examples.js |
| openExamples | 13093 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13129 | 8 | — | 0170-catalogs.js |
| readCatalog | 13144 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13210 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13218 | 7 | — | 0170-catalogs.js |
| catName | 13266 | 1 | — | 0170-catalogs.js |
| openCatalog | 13436 | 68 | — | 0170-catalogs.js |
| localName | 13509 | 8 | — | 0170-catalogs.js |
| catalogRow | 13517 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13557 | 6 | — | 0170-catalogs.js |
| argSep | 13565 | 1 | — | 0170-catalogs.js |
| syntaxText | 13566 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13577 | 4 | — | 0170-catalogs.js |
| useItem | 13581 | 5 | — | 0170-catalogs.js |
| unitText | 13624 | 5 | — | 0170-catalogs.js |
| loadSugData | 13629 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13636 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13664 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13680 | 15 | — | 0170-catalogs.js |
| unitsIn | 13697 | 14 | — | 0170-catalogs.js |
| unitNote | 13711 | 1 | — | 0170-catalogs.js |
| conversionChips | 13749 | 13 | — | 0170-catalogs.js |
| nameChips | 13764 | 40 | — | 0170-catalogs.js |
| unitCategory | 13805 | 4 | — | 0170-catalogs.js |
| showSuggest | 13809 | 11 | — | 0170-catalogs.js |
| applySuggest | 13821 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13848 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13890 | 62 | — | 0170-catalogs.js |
| argContext | 13958 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13976 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14013 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14045 | 1 | — | 0180-plot.js |
| topParts | 14047 | 12 | — | 0180-plot.js |
| topEquals | 14060 | 9 | — | 0180-plot.js |
| polarText | 14070 | 1 | — | 0180-plot.js |
| lineItems | 14072 | 28 | — | 0180-plot.js |
| equal2dKey | 14104 | 1 | — | 0180-plot.js |
| equal2dFor | 14105 | 9 | — | 0180-plot.js |
| plotItems | 14114 | 7 | — | 0180-plot.js |
| itemDefines | 14124 | 1 | — | 0180-plot.js |
| boxKind | 14139 | 1 | — | 0180-plot.js |
| tRange | 14141 | 1 | — | 0180-plot.js |
| sampleCurve | 14143 | 28 | — | 0180-plot.js |
| marchCells | 14173 | 48 | — | 0180-plot.js |
| gridAxis | 14221 | 1 | — | 0180-plot.js |
| computeImplicit | 14223 | 50 | — | 0180-plot.js |
| implicitWindow | 14274 | 8 | — | 0180-plot.js |
| shownExpr | 14285 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14297 | 1 | — | 0190-sliders.js |
| fkLetters | 14300 | 4 | — | 0190-sliders.js |
| sliderLetters | 14304 | 10 | — | 0190-sliders.js |
| withSliders | 14315 | 4 | — | 0190-sliders.js |
| sliderOf | 14322 | 9 | — | 0190-sliders.js |
| sliderSet | 14331 | 5 | — | 0190-sliders.js |
| sliderValues | 14336 | 5 | — | 0190-sliders.js |
| sliderShown | 14341 | 1 | — | 0190-sliders.js |
| sliderBox | 14344 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14472 | 22 | — | 0190-sliders.js |
| sliderGif | 14496 | 39 | — | 0190-sliders.js |
| frameWithBand | 14536 | 12 | — | 0190-sliders.js |
| closedCurve | 14550 | 6 | — | 0190-sliders.js |
| selfCrossings | 14562 | 35 | — | 0190-sliders.js |
| crossesItself | 14597 | 40 | — | 0190-sliders.js |
| polarCover | 14646 | 42 | — | 0190-sliders.js |
| overlapShare | 14688 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14728 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14759 | 1 | — | 0190-sliders.js |
| curveValue | 14760 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14781 | 23 | — | 0190-sliders.js |
| computeCurves | 14804 | 12 | — | 0190-sliders.js |
| curvesBox | 14817 | 8 | — | 0190-sliders.js |
| drawCurves | 14825 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14845 | 10 | — | 0190-sliders.js |
| openPlot | 14855 | 213 | — | 0190-sliders.js |
| openPlotWith | 15076 | 30 | — | 0190-sliders.js |
| askEngine | 15111 | 4 | — | 0190-sliders.js |
| askNumber | 15120 | 4 | — | 0190-sliders.js |
| askText | 15126 | 1 | — | 0190-sliders.js |
| withoutC | 15130 | 8 | — | 0190-sliders.js |
| applyPending | 15139 | 45 | — | 0190-sliders.js |
| compute | 15184 | 98 | — | 0190-sliders.js |
| autoView | 15282 | 50 | — | 0190-sliders.js |
| ctlRoom | 15333 | 4 | — | 0190-sliders.js |
| withoutRoom | 15338 | 5 | — | 0190-sliders.js |
| gifRoom | 15344 | 5 | — | 0190-sliders.js |
| niceStep | 15349 | 6 | — | 0190-sliders.js |
| fmt | 15356 | 7 | — | 0190-sliders.js |
| gridValues | 15365 | 8 | — | 0190-sliders.js |
| viewOk | 15374 | 4 | — | 0190-sliders.js |
| draw | 15378 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15489 | 27 | — | 0190-sliders.js |
| shortValue | 15518 | 10 | — | 0190-sliders.js |
| zoom | 15528 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15559 | 134 | — | 0190-sliders.js |
| showPoint | 15693 | 22 | — | 0190-sliders.js |
| setItems | 15716 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15748 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15796 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15797 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15802 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15818 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15822 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15823 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15838 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15867 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15881 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15906 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15968 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15974 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15976 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15980 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15992 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16006 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16012 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16021 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16047 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16065 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16089 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16101 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16110 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16115 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16123 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16143 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16166 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16174 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16176 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16190 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16216 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16218 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16224 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16239 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16247 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16249 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16269 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16292 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16298 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16305 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16327 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16358 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16364 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16374 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16406 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16426 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16428 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16438 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16456 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16464 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16471 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16488 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16500 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16513 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16515 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16520 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16526 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16527 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16529 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16530 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16537 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16547 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16555 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16607 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16628 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16633 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16641 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16656 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16688 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16757 | 65 | — | 0230-area.js |
| syncAreaBox | 16823 | 8 | — | 0230-area.js |
| setAreaOpen | 16833 | 11 | — | 0230-area.js |
| revToggled | 16846 | 11 | — | 0230-area.js |
| revFailed | 16865 | 6 | — | 0230-area.js |
| revLit | 16871 | 1 | — | 0230-area.js |
| revTo3d | 16872 | 25 | — | 0230-area.js |
| revHint | 16899 | 13 | — | 0230-area.js |
| revReady | 16914 | 7 | — | 0230-area.js |
| buildShapes | 16925 | 27 | — | 0230-area.js |
| buildShapes2d | 16952 | 1 | — | 0230-area.js |
| drawShape2d | 16955 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16967 | 23 | — | 0230-area.js |
| areaG | 16990 | 1 | — | 0230-area.js |
| areaTyped | 16994 | 1 | — | 0230-area.js |
| areaPairChanged | 16995 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17067 | 16 | — | 0230-area.js |
| findCrossings | 17087 | 44 | — | 0230-area.js |
| crossingsOver | 17134 | 12 | — | 0230-area.js |
| short | 17147 | 1 | — | 0230-area.js |
| splitRoots | 17149 | 8 | — | 0230-area.js |
| computeArea | 17160 | 12 | — | 0230-area.js |
| areaNotDrawn | 17173 | 10 | — | 0230-area.js |
| areaKey | 17184 | 4 | — | 0230-area.js |
| showAreaMode | 17188 | 7 | — | 0230-area.js |
| setAreaMode | 17195 | 11 | — | 0230-area.js |
| revealArea | 17207 | 9 | — | 0230-area.js |
| computeAreaOnly | 17217 | 95 | — | 0230-area.js |
| seriesY | 17314 | 11 | — | 0230-area.js |
| drawArea | 17325 | 88 | — | 0230-area.js |
| fmtK | 17414 | 5 | — | 0230-area.js |
| revState | 17420 | 4 | — | 0230-area.js |
| revUndoable | 17424 | 12 | — | 0230-area.js |
| revRestore | 17436 | 7 | — | 0230-area.js |
| revOpen | 17444 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17463 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17464 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17466 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17471 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17483 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17486 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17499 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17514 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17563 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17570 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17577 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17588 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17611 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17632 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17646 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17656 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17660 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17715 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17717 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17863 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17890 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17981 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18127 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18159 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18172 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18188 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18189 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18191 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18203 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18216 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18223 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18227 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18238 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18444 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18461 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18627 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18645 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18648 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18672 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18692 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18699 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18724 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18737 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18803 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18916 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18951 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18964 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18994 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19016 | 1 | — | 0260-volume.js |
| shapeTo3d | 19018 | 7 | — | 0260-volume.js |
| buildVolume3d | 19025 | 146 | — | 0260-volume.js |
| volumeAuto | 19173 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19185 | 7 | — | 0260-volume.js |
| drawSphere | 19194 | 26 | — | 0260-volume.js |
| clearVolume | 19221 | 8 | — | 0260-volume.js |
| setVolumeShade | 19231 | 15 | — | 0260-volume.js |
| solidNow | 19254 | 7 | — | 0260-volume.js |
| showSolidValues | 19261 | 17 | — | 0260-volume.js |
| solidRefresh | 19279 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19284 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19291 | 30 | — | 0260-volume.js |
| volumeSetup | 19322 | 10 | — | 0260-volume.js |
| realRegion | 19342 | 10 | — | 0260-volume.js |
| findRealRegion | 19352 | 58 | — | 0260-volume.js |
| signChanges | 19411 | 9 | — | 0260-volume.js |
| polar | 19420 | 1 | — | 0260-volume.js |
| regionExpr | 19423 | 6 | — | 0260-volume.js |
| regionNumeric | 19431 | 10 | — | 0260-volume.js |
| regionDigits | 19442 | 1 | — | 0260-volume.js |
| regionExact | 19448 | 1 | — | 0260-volume.js |
| regionIntegral | 19451 | 8 | — | 0260-volume.js |
| aboutValue | 19460 | 1 | — | 0260-volume.js |
| computeVolume | 19463 | 32 | — | 0260-volume.js |
| encOffer | 19498 | 9 | — | 0260-volume.js |
| computeSurface | 19509 | 71 | — | 0260-volume.js |
| encD | 19603 | 1 | — | 0260-volume.js |
| encGrid | 19605 | 5 | — | 0260-volume.js |
| encParts | 19611 | 22 | — | 0260-volume.js |
| encEdge | 19635 | 14 | — | 0260-volume.js |
| nearSimples | 19650 | 12 | — | 0260-volume.js |
| nearSimple | 19662 | 1 | — | 0260-volume.js |
| shiftSq | 19664 | 1 | — | 0260-volume.js |
| encValues | 19666 | 1 | — | 0260-volume.js |
| encRound | 19668 | 39 | — | 0260-volume.js |
| encRect | 19709 | 33 | — | 0260-volume.js |
| encSum | 19744 | 28 | — | 0260-volume.js |
| encNumeric | 19774 | 6 | — | 0260-volume.js |
| encText | 19781 | 12 | — | 0260-volume.js |
| encExpr | 19795 | 13 | — | 0260-volume.js |
| encIntegral | 19810 | 20 | — | 0260-volume.js |
| encRegion | 19833 | 34 | — | 0260-volume.js |
| computeEnclosed | 19868 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19958 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19959 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19972 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19984 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20005 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20007 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20107 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20180 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20197 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20197 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20199 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20207 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20222 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20230 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20236 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20271 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20281 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20293 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20377 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20383 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20392 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20471 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20473 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20482 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20507 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20538 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20604 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20624 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20637 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20648 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20649 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20715 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20755 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20769 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20770 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20776 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20800 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20809 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20844 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20851 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20854 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20861 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20879 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20886 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20914 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20920 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20921 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21111 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21124 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21174 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21182 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21198 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21232 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21250 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21251 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21258 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21264 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21276 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21281 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21296 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21315 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21336 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21386 | 10 | — | 0290-3d-plot-1.js |
| labText | 21397 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21400 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21401 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21412 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21427 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21432 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21451 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21466 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21495 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21497 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21499 | 1 | — | 0290-3d-plot-1.js |
| digits | 21501 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21511 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21515 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21522 | 29 | — | 0290-3d-plot-1.js |
| digText | 21552 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21561 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21563 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21565 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21569 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21581 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21661 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21670 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21686 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21693 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21866 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21893 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21922 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21943 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21955 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21968 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21981 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22039 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22042 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22071 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22149 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22180 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22221 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22266 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22273 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22279 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22288 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22293 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22299 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22300 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22301 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22305 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22306 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22307 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22315 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22367 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22391 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22448 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22478 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22511 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22535 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22542 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22601 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22608 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22819 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22838 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22881 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22884 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22885 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22887 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22891 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22897 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23012 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23061 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23081 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23216 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23229 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23286 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23407 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23572 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23615 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23816 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23837 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23839 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23850 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23869 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23900 | 1 | — | 0310-3d-plot-3.js |
| pp | 23902 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23905 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23912 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23922 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23929 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23967 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24007 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24015 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24022 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24052 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24054 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24061 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24078 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24092 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24167 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24282 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24352 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24381 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24434 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24459 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24518 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24530 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24782 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24786 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25573 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25586 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25607 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25638 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25858 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25861 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25871 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25877 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25883 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25895 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25941 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25955 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25975 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25998 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26022 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26042 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26059 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26064 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26070 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26084 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26085 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26128 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26142 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26166 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26179 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26206 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26749 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26755 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26759 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26760 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26761 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26767 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26786 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26844 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26848 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26854 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26862 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26875 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27080 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27137 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27140 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27143 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27144 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27145 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27171 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27178 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27190 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27199 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27219 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27242 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27248 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27252 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27271 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27309 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27353 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27387 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27389 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27390 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27396 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27398 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27410 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27423 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27435 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27446 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27465 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27478 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27500 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27507 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27519 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27524 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27569 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27597 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27612 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27660 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27908 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27933 | 14 | — | 0380-user-definitions.js |
| noteNames | 27948 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27967 | 8 | — | 0380-user-definitions.js |
| noArgument | 27976 | 1 | — | 0380-user-definitions.js |
| savedForm | 27978 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27983 | 30 | — | 0380-user-definitions.js |
| renameDef | 28017 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28028 | 5 | — | 0380-user-definitions.js |
| defsNow | 28066 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28072 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28088 | 1 | — | 0380-user-definitions.js |
| openDefs | 28089 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28244 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28252 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28271 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28299 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28309 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28310 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28319 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28330 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28340 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28384 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28405 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28417 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28430 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28443 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28444 | 28 | — | 0400-history-search-selection.js |
| selKey | 28477 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28478 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28502 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28527 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28535 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28564 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28571 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28585 | 15 | — | 0400-history-search-selection.js |
| selMore | 28600 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28673 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28678 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28690 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28691 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28707 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28716 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28746 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28760 | 7 | — | 0410-memory-keys.js |
| showMemory | 28767 | 11 | — | 0410-memory-keys.js |
| memOp | 28784 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28803 | 1 | — | 0410-memory-keys.js |
| memRecall | 28812 | 3 | — | 0410-memory-keys.js |
| memAdd | 28817 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28887 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28901 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28918 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28923 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28940 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28950 | 5 | — | 0420-what-is-new.js |
| CARDS | 28957 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28965 | 5 | — | 0420-what-is-new.js |
| closeNews | 28972 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28973 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29017 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29040 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29041 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29044 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29055 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29057 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29085 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29091 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29099 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29104 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29113 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29163 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29165 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29181 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29191 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29201 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29209 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29211 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29232 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29254 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29272 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29281 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29298 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29301 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29307 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29316 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29326 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29337 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29362 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29366 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29373 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29394 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29395 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29409 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29415 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29421 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29436 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29540 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29547 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29575 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29581 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29590 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29597 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29604 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29610 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29615 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29620 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29621 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29622 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29631 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29636 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29647 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29654 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29678 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29681 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29698 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29729 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29739 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29744 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29747 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29750 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29754 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29765 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29784 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30006 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30023 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30025 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30033 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30037 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30044 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30053 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30060 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30067 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30090 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30091 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30095 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30107 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30121 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30183 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30216 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30303 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30316 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30353 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30355 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30357 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30360 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30367 | 1 | — | 0440-everyday-calculations.js |
| grown | 30370 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30372 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30451 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30453 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30492 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30499 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30501 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30502 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30504 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30504 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30523 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30536 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30545 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30604 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30614 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30624 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30722 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30796 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30845 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30922 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30966 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30976 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31036 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31045 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31073 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31119 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31134 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31138 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31144 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31150 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31197 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31213 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31215 | 5 | — | 0460-statistics-1.js |
| statNum | 31221 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31236 | 5 | — | 0460-statistics-1.js |
| statVal | 31245 | 4 | — | 0460-statistics-1.js |
| statPlain | 31257 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31268 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31280 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31292 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31305 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31312 | 4 | — | 0460-statistics-1.js |
| statMedian | 31322 | 1 | — | 0460-statistics-1.js |
| statSum | 31326 | 5 | — | 0460-statistics-1.js |
| statOne | 31332 | 17 | — | 0460-statistics-1.js |
| allSame | 31352 | 1 | — | 0460-statistics-1.js |
| statLine | 31355 | 17 | — | 0460-statistics-1.js |
| statR2 | 31374 | 10 | — | 0460-statistics-1.js |
| statModels | 31385 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31502 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31516 | 1 | — | 0460-statistics-1.js |
| notePut | 31517 | 1 | — | 0460-statistics-1.js |
| noteSum | 31518 | 1 | — | 0460-statistics-1.js |
| cellPut | 31521 | 1 | — | 0460-statistics-1.js |
| cellSum | 31522 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31523 | 21 | — | 0460-statistics-1.js |
| slipKey | 31572 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31574 | 155 | — | 0460-statistics-1.js |
| importDecode | 31746 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31764 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31785 | 7 | — | 0460-statistics-1.js |
| importParse | 31793 | 33 | — | 0460-statistics-1.js |
| importFailText | 31826 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31840 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31855 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31931 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31955 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31961 | 2 | — | 0460-statistics-1.js |
| noteWord | 31965 | 1 | — | 0460-statistics-1.js |
| noteUses | 31967 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31981 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32671 | 9 | — | 0470-statistics-2.js |
| DISTS | 32681 | 7 | — | 0470-statistics-2.js |
| distCheck | 32690 | 7 | — | 0470-statistics-2.js |
| distPdf | 32698 | 14 | — | 0470-statistics-2.js |
| distMoments | 32733 | 7 | — | 0470-statistics-2.js |
| distRange | 32740 | 8 | — | 0470-statistics-2.js |
| distExpr | 32754 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32769 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32789 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32832 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32860 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32876 | 8 | — | 0470-statistics-2.js |
| tickNum | 32884 | 1 | — | 0470-statistics-2.js |
| binStep | 32888 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32899 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32901 | 1 | — | 0470-statistics-2.js |
| statsNow | 32907 | 1 | — | 0470-statistics-2.js |
| statsWith | 32914 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32926 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32949 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32963 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33717 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33723 | 5 | — | 0470-statistics-2.js |
| unitKind | 33741 | 1 | — | 0470-statistics-2.js |
| convUnits | 33744 | 1 | — | 0470-statistics-2.js |
| unitShort | 33746 | 1 | — | 0470-statistics-2.js |
| unitName | 33748 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33750 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33751 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33753 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33755 | 4 | — | 0470-statistics-2.js |
| plainText | 33765 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33767 | 6 | — | 0470-statistics-2.js |
| currencySign | 33774 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33781 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33783 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33786 | 1 | — | 0470-statistics-2.js |
| unitParts | 33788 | 13 | — | 0470-statistics-2.js |
| unitWords | 33802 | 1 | — | 0470-statistics-2.js |
| unitFind | 33804 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33826 | 33 | — | 0470-statistics-2.js |
| openConverter | 33861 | 5 | — | 0470-statistics-2.js |
| convertPane | 33873 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33880 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34344 | 1 | — | 0480-tools-1.js |
| toolMatches | 34345 | 6 | — | 0480-tools-1.js |
| toolTexts | 34356 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34369 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34378 | 4 | — | 0480-tools-1.js |
| toolMoment | 34387 | 1 | — | 0480-tools-1.js |
| toolCopy | 34388 | 1 | — | 0480-tools-1.js |
| toolKeep | 34389 | 1 | — | 0480-tools-1.js |
| toolMemo | 34391 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34392 | 1 | — | 0480-tools-1.js |
| itApi | 34393 | 8 | — | 0480-tools-1.js |
| loadCAD | 34402 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34408 | 4 | — | 0480-tools-1.js |
| cadApi | 34412 | 12 | — | 0480-tools-1.js |
| openCAD | 34424 | 4 | — | 0480-tools-1.js |
| pickCad | 34430 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34455 | 8 | — | 0480-tools-1.js |
| cadArrived | 34463 | 26 | — | 0480-tools-1.js |
| loadAR | 34490 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34493 | 4 | — | 0480-tools-1.js |
| arApi | 34499 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34506 | 3 | — | 0480-tools-1.js |
| loadTech | 34512 | 4 | — | 0480-tools-1.js |
| jsonOf | 34516 | 1 | — | 0480-tools-1.js |
| techApi | 34517 | 23 | — | 0480-tools-1.js |
| openTech | 34540 | 3 | — | 0480-tools-1.js |
| openToolLine | 34544 | 1 | — | 0480-tools-1.js |
| itKindOf | 34549 | 17 | — | 0480-tools-1.js |
| itWork | 34566 | 4 | — | 0480-tools-1.js |
| itPreview | 34571 | 8 | — | 0480-tools-1.js |
| itCommit | 34580 | 13 | — | 0480-tools-1.js |
| updateItBand | 34596 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34612 | 3 | — | 0480-tools-1.js |
| useTool | 34615 | 11 | — | 0480-tools-1.js |
| toolRow | 34626 | 5 | — | 0480-tools-1.js |
| openTools | 34631 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34697 | 2 | — | 0480-tools-1.js |
| PV | 34700 | 23 | — | 0480-tools-1.js |
| PHYS | 34725 | 146 | — | 0480-tools-1.js |
| typedSig | 34873 | 8 | — | 0480-tools-1.js |
| sigRound | 34885 | 17 | — | 0480-tools-1.js |
| unitShow | 34903 | 1 | — | 0480-tools-1.js |
| supNum | 34904 | 1 | — | 0480-tools-1.js |
| unitDim | 34907 | 8 | — | 0480-tools-1.js |
| closedExpr | 34918 | 1 | — | 0480-tools-1.js |
| physValue | 34919 | 16 | — | 0480-tools-1.js |
| physParse | 34936 | 6 | — | 0480-tools-1.js |
| physAsk | 34955 | 1 | — | 0480-tools-1.js |
| physGate | 34957 | 21 | — | 0480-tools-1.js |
| physSolve | 34978 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35030 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35227 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35228 | 1 | — | 0480-tools-1.js |
| prRng | 35231 | 5 | — | 0480-tools-1.js |
| prGcd | 35236 | 1 | — | 0480-tools-1.js |
| prQ | 35237 | 1 | — | 0480-tools-1.js |
| prQtext | 35238 | 1 | — | 0480-tools-1.js |
| prPoly | 35241 | 9 | — | 0480-tools-1.js |
| prMake | 35251 | 75 | — | 0480-tools-1.js |
| prSteps | 35327 | 1 | — | 0480-tools-1.js |
| prAsk | 35328 | 6 | — | 0480-tools-1.js |
| prAnswer | 35335 | 8 | — | 0480-tools-1.js |
| prParts | 35344 | 7 | — | 0480-tools-1.js |
| prJudge | 35352 | 23 | — | 0480-tools-1.js |
| prHint | 35376 | 11 | — | 0480-tools-1.js |
| prRedo | 35387 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35388 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35389 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35393 | 2 | — | 0480-tools-1.js |
| prIsIT | 35395 | 1 | — | 0480-tools-1.js |
| prSub | 35396 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35397 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35398 | 76 | — | 0480-tools-1.js |
| prAskIT | 35474 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35500 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35512 | 18 | — | 0480-tools-1.js |
| prHintIT | 35531 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35559 | 32 | — | 0480-tools-1.js |
| itGoName | 35707 | 6 | — | 0490-tools-2.js |
| itGo | 35713 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35718 | 23 | — | 0490-tools-2.js |
| openITIndex | 35741 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35755 | 13 | — | 0490-tools-2.js |
| prPrint | 35768 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35778 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35888 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35972 | 1 | — | 0490-tools-2.js |
| cardOf | 35981 | 1 | — | 0490-tools-2.js |
| levelName | 35982 | 1 | — | 0490-tools-2.js |
| openLearn | 35983 | 30 | — | 0490-tools-2.js |
| cardGraph | 36014 | 37 | — | 0490-tools-2.js |
| cardExample | 36055 | 18 | — | 0490-tools-2.js |
| cardSection | 36073 | 1 | — | 0490-tools-2.js |
| symLearned | 36090 | 1 | — | 0490-tools-2.js |
| symDictInto | 36091 | 25 | — | 0490-tools-2.js |
| symExample | 36120 | 7 | — | 0490-tools-2.js |
| symSlider | 36128 | 28 | — | 0490-tools-2.js |
| openSymCard | 36157 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36184 | 33 | — | 0490-tools-2.js |
| openCard | 36218 | 34 | — | 0490-tools-2.js |
| autoArgs | 36253 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36254 | 27 | — | 0490-tools-2.js |
| keyWhere | 36285 | 8 | — | 0490-tools-2.js |
| howShown | 36293 | 1 | — | 0490-tools-2.js |
| howGo | 36294 | 1 | — | 0490-tools-2.js |
| howRow | 36295 | 9 | — | 0490-tools-2.js |
| cardForLine | 36305 | 24 | — | 0490-tools-2.js |
| cardKeys | 36330 | 1 | — | 0490-tools-2.js |
| cardHow | 36335 | 7 | — | 0490-tools-2.js |
| lsE | 36343 | 1 | — | 0490-tools-2.js |
| lsS | 36344 | 1 | — | 0490-tools-2.js |
| ownText | 36346 | 1 | — | 0490-tools-2.js |
| lessonFill | 36357 | 10 | — | 0490-tools-2.js |
| prHow | 36369 | 1 | — | 0490-tools-2.js |
| unitSheet | 36372 | 10 | — | 0490-tools-2.js |
| newestLine | 36385 | 1 | — | 0490-tools-2.js |
| openToolId | 36386 | 1 | — | 0490-tools-2.js |
| open3dTry | 36387 | 7 | — | 0490-tools-2.js |
| needLine | 36394 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36395 | 36 | — | 0490-tools-2.js |
| openAppCard | 36431 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36450 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36455 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36463 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36475 | 8 | — | 0500-lists.js |
| openLists | 36483 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36507 | 2 | — | 0510-result-actions.js |
| copyActs | 36509 | 1 | — | 0510-result-actions.js |
| valueSheet | 36510 | 6 | — | 0510-result-actions.js |
| resultSheet | 36524 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36537 | 7 | — | 0510-result-actions.js |
| keepResult | 36552 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36562 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36738 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36946 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36988 | 1 | — | 0520-settings.js |
| updateChips | 36989 | 12 | — | 0520-settings.js |
| fitBar | 37009 | 6 | — | 0520-settings.js |
| fitEntry | 37034 | 27 | — | 0520-settings.js |
| fieldInSight | 37063 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37073 | 10 | — | 0520-settings.js |
| precisionOther | 37084 | 6 | — | 0520-settings.js |
| cycle | 37090 | 7 | — | 0520-settings.js |
| quickNow | 37101 | 1 | — | 0520-settings.js |
| quickSheet | 37102 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37124 | 6 | — | 0520-settings.js |
| saveSettings | 37135 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37153 | 5 | — | 0530-about.js |
| shareApp | 37159 | 6 | — | 0530-about.js |
| sendFeedback | 37167 | 9 | — | 0530-about.js |
| openAbout | 37176 | 53 | — | 0530-about.js |
| loadLicenses | 37230 | 10 | — | 0530-about.js |
| openLicenses | 37240 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37269 | 1 | — | 0540-pro.js |
| proPrompt | 37275 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37312 | 5 | — | 0540-pro.js |
| openTerms | 37320 | 1 | — | 0540-pro.js |
| cautionLine | 37326 | 4 | — | 0540-pro.js |
| joinSentences | 37331 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37336 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37348 | 1 | — | 0540-pro.js |
| PRO_LINE | 37350 | 24 | — | 0540-pro.js |
| PRO_INFO | 37375 | 32 | — | 0540-pro.js |
| proFeatures | 37411 | 7 | — | 0540-pro.js |
| proIco | 37441 | 6 | — | 0540-pro.js |
| freeFeatures | 37448 | 6 | — | 0540-pro.js |
| openPro | 37454 | 7 | — | 0540-pro.js |
| proStrip | 37465 | 18 | — | 0540-pro.js |
| fillPro | 37483 | 78 | — | 0540-pro.js |
| buyPro | 37561 | 4 | — | 0540-pro.js |
| restorePro | 37565 | 5 | — | 0540-pro.js |
| proChanged | 37571 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37587 | 30 | — | 0550-export.js |
| plainNumber | 37622 | 4 | — | 0550-export.js |
| clearHistImport | 37634 | 4 | histImport | 0550-export.js |
| importHistory | 37638 | 6 | histImport | 0550-export.js |
| csvContext | 37659 | 6 | — | 0550-export.js |
| readContext | 37665 | 13 | — | 0550-export.js |
| mapSnapshot | 37678 | 1 | — | 0550-export.js |
| fitFormOk | 37683 | 1 | — | 0550-export.js |
| histArith | 37684 | 1 | — | 0550-export.js |
| histValueOk | 37685 | 1 | — | 0550-export.js |
| saysExact | 37688 | 1 | — | 0550-export.js |
| keptValueOk | 37689 | 1 | — | 0550-export.js |
| histDec | 37697 | 1 | — | 0550-export.js |
| histKindCell | 37705 | 1 | — | 0550-export.js |
| histValueCell | 37713 | 1 | — | 0550-export.js |
| histSolFits | 37716 | 9 | — | 0550-export.js |
| histValueFits | 37728 | 21 | — | 0550-export.js |
| histToolFromFile | 37753 | 15 | — | 0550-export.js |
| exprForm | 37772 | 1 | — | 0550-export.js |
| histKeyExpr | 37773 | 1 | — | 0550-export.js |
| histFromComma | 37775 | 7 | — | 0550-export.js |
| histFromFile | 37786 | 6 | — | 0550-export.js |
| histExprFromFile | 37795 | 4 | — | 0550-export.js |
| histMinute | 37801 | 1 | — | 0550-export.js |
| histFileSame | 37814 | 23 | — | 0550-export.js |
| histAnswerKey | 37840 | 6 | — | 0550-export.js |
| histSameLine | 37849 | 2 | — | 0550-export.js |
| renumberRead | 37855 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37870 | 6 | — | 0550-export.js |
| parseHistoryFile | 37877 | 98 | — | 0550-export.js |
| histCsvKey | 38000 | 1 | — | 0550-export.js |
| readHistoryFile | 38009 | 85 | histPinned | 0550-export.js |
| historyFileText | 38098 | 1 | — | 0550-export.js |
| exportHistory | 38101 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38125 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38130 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38138 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38148 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38154 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38163 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38181 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38211 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38234 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38246 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38257 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38295 | 7 | — | 0570-back-pause.js |
| resetKeys | 38306 | 5 | — | 0570-back-pause.js |
| resetSheet | 38311 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38336 | 12 | — | 0570-back-pause.js |
| undoReady | 38350 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38354 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38356 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38359 | 7 | — | 0570-back-pause.js |
| resetAll | 38366 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38396 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38405 | 23 | — | 0570-back-pause.js |
| defsOf | 38428 | 1 | — | 0570-back-pause.js |
| namesGone | 38430 | 10 | — | 0570-back-pause.js |
| putBackLater | 38443 | 7 | — | 0570-back-pause.js |
| lostSheet | 38452 | 10 | — | 0570-back-pause.js |
| resetUndo | 38462 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38523 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38532 | 4 | — | 0570-back-pause.js |
| plainObj | 38536 | 1 | — | 0570-back-pause.js |
| keptInner | 38538 | 1 | — | 0570-back-pause.js |
| nameOk | 38540 | 1 | — | 0570-back-pause.js |
| textOk | 38541 | 1 | — | 0570-back-pause.js |
| defVarOk | 38542 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38543 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38546 | 2 | — | 0570-back-pause.js |
| backupValue | 38549 | 57 | — | 0570-back-pause.js |
| backupCheck | 38609 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38658 | 4 | — | 0570-back-pause.js |
| utf8Size | 38683 | 10 | — | 0570-back-pause.js |
| megabytes | 38693 | 1 | — | 0570-back-pause.js |
| groupedInt | 38694 | 1 | — | 0570-back-pause.js |
| backupOver | 38696 | 35 | — | 0570-back-pause.js |
| backupData | 38732 | 24 | — | 0570-back-pause.js |
| backupExport | 38756 | 31 | — | 0570-back-pause.js |
| backupSaved | 38788 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38802 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38820 | 13 | — | 0570-back-pause.js |
| backupArrived | 38834 | 7 | — | 0570-back-pause.js |
| backupSheet | 38842 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38872 | 1 | — | 0570-back-pause.js |
| defineEach | 38874 | 13 | — | 0570-back-pause.js |
| backupApply | 38887 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38938 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38939 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38972 | 3 | — | 0580-boot.js |
| activeSkin | 38975 | 1 | — | 0580-boot.js |
| skinFace | 38977 | 6 | — | 0580-boot.js |
| openSettingAt | 38984 | 8 | — | 0580-boot.js |
| openThemes | 38993 | 5 | — | 0580-boot.js |
| closeSkinTip | 39003 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39004 | 21 | skinTip | 0580-boot.js |
| tellBars | 39028 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39038 | 7 | — | 0580-boot.js |
| addKeyHint | 39046 | 4 | — | 0580-boot.js |
| syncKeyHints | 39050 | 6 | — | 0580-boot.js |
| fitKeyHints | 39058 | 13 | — | 0580-boot.js |
| applyTheme | 39072 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39103 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39128 | 19 | — | 0580-boot.js |
| chooseLanguage | 39150 | 5 | — | 0580-boot.js |
| langAutoLabel | 39156 | 5 | — | 0580-boot.js |
| langAutoNote | 39161 | 1 | — | 0580-boot.js |
| setLanguage | 39162 | 25 | — | 0580-boot.js |
| laterScript | 39215 | 12 | — | 0580-boot.js |
| holdTaps | 39228 | 8 | — | 0580-boot.js |
| boot | 39236 | 33 | — | 0580-boot.js |
| startupMark | 39274 | 8 | — | 0580-boot.js |
| startTimes | 39283 | 6 | — | 0580-boot.js |
| startEngine | 39289 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39333 | 7 | — | 0580-boot.js |
