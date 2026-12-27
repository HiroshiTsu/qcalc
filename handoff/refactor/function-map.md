# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,378、ページの関数の一番上の関数 1,808、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24787 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32964 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31982 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26207 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5767 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33881 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24531 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27661 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29785 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14856 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36739 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18239 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26876 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23616 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9741 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20922 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35031 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22609 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21694 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18462 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12259 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23408 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31575 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28090 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19026 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34726 | 146 | tools | 0480-tools-1.js |
| revShells | 17718 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17982 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5064 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15560 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12429 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1892 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2887 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1713 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11483 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1899 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2392 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28271 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8856 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2854 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28384 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31854 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1896 | 57 | 2 | keepLine, releaseKept |
| histSel | 1873 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1901 | 8 | 2 | liveCell, liveCellOff |
| page | 2183 | 8 | 2 | setPage, settingsChanged |
| sugData | 13598 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1875 | 5 | 2 | memAdd, memOp |
| backupTip | 38938 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1873 | 4 | 2 | closeNews, showNews |
| fromBand | 1902 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5689 | 4 | 2 | commit, commitWork |
| stopping | 5689 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39003 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1873 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1901 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1972 | 2 | 2 | autoFold, foldKeys |
| refitT | 869 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 953 | 1 | 2 | openSettings, saveSettings |
| livePending | 1900 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3609 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5689 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12918 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13598 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37632 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38246 | 1 | 2 | fileSaved, saveText |
| S | 918 | 81 | 1 | openSettings |
| NF | 985 | 46 | 1 | applyNumFmt |
| commaMode | 985 | 30 | 1 | applyNumFmt |
| engineReady | 3609 | 12 | 1 | startEngine |
| ansNos | 1731 | 10 | 1 | setAnsNos |
| PRO | 1271 | 6 | 1 | proChanged |
| dualKeys | 2392 | 6 | 1 | applyDualKeys |
| keysFolded | 2436 | 6 | 1 | foldKeys |
| rpnKeys | 2347 | 5 | 1 | buildKeypad |
| histTouching | 1915 | 4 | 1 | histTouchEnd |
| digitsSeen | 29201 | 4 | 1 | digitsMark |
| histReveal | 1905 | 3 | 1 | revealHistLine |
| pinch | 2032 | 3 | 1 | bindPinch |
| engineName | 37144 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1900 | 2 | 1 | showPreview |
| progEl | 2564 | 2 | 1 | progBand |
| rpnEl | 2764 | 2 | 1 | rpnPaint |
| previewTimer | 3609 | 2 | 1 | exprChanged |
| busyTimer | 5689 | 2 | 1 | commitWork |
| flashTimer | 6060 | 2 | 1 | flashRecorded |
| iRad | 15971 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 847 | 1 | — | 0040-settings.js |
| clampText | 848 | 1 | — | 0040-settings.js |
| textFactor | 849 | 1 | — | 0040-settings.js |
| textScale | 850 | 1 | — | 0040-settings.js |
| histScale | 851 | 1 | — | 0040-settings.js |
| wrapMode | 859 | 1 | — | 0040-settings.js |
| wrapChars | 860 | 1 | — | 0040-settings.js |
| applyWrap | 861 | 5 | — | 0040-settings.js |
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
| givenExpr | 3574 | 25 | — | 0090-elements-2.js |
| normalizeField | 3599 | 7 | — | 0090-elements-2.js |
| noteField | 3616 | 9 | — | 0090-elements-2.js |
| stepField | 3625 | 13 | — | 0090-elements-2.js |
| syncTyping | 3640 | 1 | — | 0090-elements-2.js |
| exprChanged | 3641 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3662 | 1 | — | 0090-elements-2.js |
| asRead | 3663 | 1 | — | 0090-elements-2.js |
| treeProblem | 3665 | 23 | — | 0090-elements-2.js |
| isOpen | 3689 | 1 | — | 0090-elements-2.js |
| updateMathView | 3693 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3726 | 9 | — | 0090-elements-2.js |
| mathMarks | 3738 | 9 | — | 0090-elements-2.js |
| naturalSource | 3753 | 8 | — | 0090-elements-2.js |
| revealAt | 3761 | 10 | — | 0090-elements-2.js |
| revealIn | 3772 | 5 | — | 0090-elements-2.js |
| inputNotes | 3823 | 72 | — | 0090-elements-2.js |
| withNotes | 3897 | 10 | — | 0090-elements-2.js |
| previewFor | 3909 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3934 | 9 | — | 0090-elements-2.js |
| previewRefs | 3946 | 9 | — | 0090-elements-2.js |
| stopPreview | 3957 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3958 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3997 | 17 | — | 0090-elements-2.js |
| resultOf | 4016 | 1 | — | 0090-elements-2.js |
| shownText | 4017 | 6 | — | 0090-elements-2.js |
| displayResult | 4023 | 7 | — | 0090-elements-2.js |
| typedAgain | 4034 | 5 | — | 0090-elements-2.js |
| copyResultText | 4039 | 5 | — | 0090-elements-2.js |
| latexOf | 4047 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4081 | 20 | — | 0090-elements-2.js |
| ungroupText | 4103 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4109 | 4 | — | 0090-elements-2.js |
| resultText | 4113 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4124 | 40 | — | 0090-elements-2.js |
| supText | 4177 | 1 | — | 0090-elements-2.js |
| topApprox | 4179 | 13 | — | 0090-elements-2.js |
| answerWords | 4195 | 6 | — | 0090-elements-2.js |
| resultLines | 4202 | 7 | — | 0090-elements-2.js |
| hasUnits | 4210 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4218 | 7 | — | 0090-elements-2.js |
| numberNodes | 4228 | 41 | — | 0090-elements-2.js |
| plainInto | 4270 | 14 | — | 0090-elements-2.js |
| groupText | 4290 | 14 | — | 0090-elements-2.js |
| mathWords | 4308 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4372 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4403 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4440 | 7 | — | 0090-elements-2.js |
| showResult | 4447 | 20 | — | 0090-elements-2.js |
| showReply | 4467 | 1 | — | 0090-elements-2.js |
| fitLines | 4470 | 34 | — | 0090-elements-2.js |
| isMathWord | 4507 | 1 | — | 0090-elements-2.js |
| mathResult | 4510 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4721 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4722 | 6 | — | 0090-elements-2.js |
| argName | 4808 | 8 | — | 0090-elements-2.js |
| argNames | 4816 | 1 | — | 0090-elements-2.js |
| kindText | 4817 | 7 | — | 0090-elements-2.js |
| localMessage | 4826 | 16 | — | 0090-elements-2.js |
| sayable | 4850 | 1 | — | 0090-elements-2.js |
| POLE | 4851 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4852 | 1 | — | 0090-elements-2.js |
| typedCall | 4854 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4858 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4869 | 1 | — | 0100-giac-1.js |
| casKind | 4873 | 4 | — | 0100-giac-1.js |
| lateReply | 4877 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4879 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4892 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4893 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4903 | 7 | — | 0100-giac-1.js |
| casHint | 4911 | 13 | — | 0100-giac-1.js |
| casLoad | 4927 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4931 | 9 | — | 0100-giac-1.js |
| casFailText | 4942 | 1 | — | 0100-giac-1.js |
| casPlain | 4949 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4950 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4955 | 6 | — | 0100-giac-1.js |
| casChecks | 4964 | 1 | — | 0100-giac-1.js |
| casSame | 4965 | 1 | — | 0100-giac-1.js |
| casClose | 4965 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4966 | 1 | — | 0100-giac-1.js |
| casCheck | 4966 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4973 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5003 | 21 | — | 0100-giac-1.js |
| casAngled | 5029 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5035 | 16 | — | 0100-giac-1.js |
| casSigned | 5054 | 9 | — | 0100-giac-1.js |
| casTry | 5064 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5212 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5235 | 66 | — | 0100-giac-1.js |
| whyNone | 5302 | 6 | — | 0100-giac-1.js |
| topArgs | 5309 | 10 | — | 0100-giac-1.js |
| orderNote | 5321 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5324 | 1 | — | 0100-giac-1.js |
| engineForm | 5325 | 1 | — | 0100-giac-1.js |
| exactAgain | 5336 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5347 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5385 | 15 | — | 0100-giac-1.js |
| quantityName | 5400 | 1 | — | 0100-giac-1.js |
| dimText | 5402 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5414 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5424 | 11 | — | 0100-giac-1.js |
| targetOf | 5436 | 19 | — | 0100-giac-1.js |
| dimSum | 5456 | 1 | — | 0100-giac-1.js |
| powersOf | 5457 | 1 | — | 0100-giac-1.js |
| sourceOf | 5459 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5478 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5479 | 1 | — | 0100-giac-1.js |
| otherKind | 5480 | 1 | — | 0100-giac-1.js |
| nearKind | 5483 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5539 | 25 | — | 0100-giac-1.js |
| showPreview | 5572 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5584 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5585 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5586 | 39 | — | 0100-giac-1.js |
| inchHint | 5628 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5642 | 1 | — | 0100-giac-1.js |
| symbolNote | 5645 | 21 | — | 0100-giac-1.js |
| inNote | 5667 | 4 | — | 0100-giac-1.js |
| inchNote | 5671 | 10 | — | 0100-giac-1.js |
| cutMessage | 5682 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5704 | 1 | — | 0100-giac-1.js |
| fieldStep | 5705 | 1 | — | 0100-giac-1.js |
| later | 5706 | 1 | — | 0100-giac-1.js |
| waits | 5707 | 1 | — | 0100-giac-1.js |
| commit | 5728 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5747 | 5 | — | 0100-giac-1.js |
| unanswered | 5754 | 7 | — | 0100-giac-1.js |
| exactCame | 5764 | 3 | — | 0100-giac-1.js |
| commitWork | 5767 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6052 | 1 | — | 0100-giac-1.js |
| keptStale | 6053 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6057 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6061 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6071 | 12 | — | 0100-giac-1.js |
| keepLine | 6083 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6124 | 20 | — | 0100-giac-1.js |
| releaseKept | 6146 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6178 | 1 | — | 0100-giac-1.js |
| keptCut | 6185 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6236 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6261 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6294 | 16 | — | 0100-giac-1.js |
| definitionKept | 6312 | 23 | — | 0100-giac-1.js |
| definitionMade | 6335 | 11 | — | 0100-giac-1.js |
| setInput | 6346 | 12 | — | 0100-giac-1.js |
| hasAns | 6364 | 1 | — | 0110-giac-2.js |
| ansResolved | 6365 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6386 | 7 | — | 0110-giac-2.js |
| announce | 6418 | 7 | — | 0110-giac-2.js |
| formBoxes | 6451 | 1 | — | 0110-giac-2.js |
| cfRow | 6453 | 1 | — | 0110-giac-2.js |
| cfCol | 6454 | 1 | — | 0110-giac-2.js |
| cfOp | 6455 | 1 | — | 0110-giac-2.js |
| cfBig | 6456 | 1 | — | 0110-giac-2.js |
| cfT | 6457 | 1 | — | 0110-giac-2.js |
| cfLbl | 6458 | 1 | — | 0110-giac-2.js |
| textWidth | 6558 | 1 | — | 0110-giac-2.js |
| cfTeX | 6560 | 1 | — | 0110-giac-2.js |
| renderTeX | 6561 | 4 | — | 0110-giac-2.js |
| scanBox | 6569 | 11 | — | 0110-giac-2.js |
| boxText | 6581 | 5 | — | 0110-giac-2.js |
| asUnknown | 6589 | 5 | — | 0110-giac-2.js |
| formUnknown | 6597 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6599 | 9 | — | 0110-giac-2.js |
| formVar | 6609 | 5 | — | 0110-giac-2.js |
| formValue | 6614 | 10 | — | 0110-giac-2.js |
| eqNames | 6625 | 4 | — | 0110-giac-2.js |
| countEq | 6629 | 1 | — | 0110-giac-2.js |
| formProblems | 6631 | 36 | — | 0110-giac-2.js |
| formMissing | 6668 | 9 | — | 0110-giac-2.js |
| openForm | 6678 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6801 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6863 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6887 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6937 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6941 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6976 | 7 | — | 0110-giac-2.js |
| showCellPos | 6983 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6988 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7017 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7027 | 1 | — | 0110-giac-2.js |
| buildEquations | 7028 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7062 | 2 | — | 0110-giac-2.js |
| removeEquation | 7064 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7075 | 6 | — | 0110-giac-2.js |
| eqSide | 7082 | 5 | — | 0110-giac-2.js |
| solveExpr | 7087 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7101 | 4 | — | 0110-giac-2.js |
| closeForm | 7105 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7117 | 4 | — | 0110-giac-2.js |
| focusBox | 7124 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7133 | 11 | — | 0110-giac-2.js |
| formEnter | 7147 | 17 | — | 0110-giac-2.js |
| formChanged | 7164 | 68 | — | 0110-giac-2.js |
| revealResult | 7236 | 14 | — | 0110-giac-2.js |
| formInsert | 7251 | 17 | — | 0110-giac-2.js |
| formCalculate | 7268 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7301 | 8 | — | 0110-giac-2.js |
| formRestore | 7309 | 8 | — | 0110-giac-2.js |
| formRemember | 7318 | 19 | — | 0110-giac-2.js |
| keepDraft | 7340 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7345 | 5 | — | 0110-giac-2.js |
| formStep | 7351 | 14 | — | 0110-giac-2.js |
| formClear | 7365 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7376 | 23 | — | 0110-giac-2.js |
| matrixCells | 7400 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7410 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7423 | 8 | — | 0110-giac-2.js |
| tableIn | 7440 | 18 | — | 0110-giac-2.js |
| splitRow | 7458 | 1 | — | 0110-giac-2.js |
| pasteValue | 7474 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7482 | 10 | — | 0110-giac-2.js |
| pastedValues | 7493 | 7 | — | 0110-giac-2.js |
| pastedCells | 7501 | 8 | — | 0110-giac-2.js |
| pasteText | 7511 | 6 | — | 0110-giac-2.js |
| clipApi | 7520 | 1 | — | 0110-giac-2.js |
| clipShow | 7523 | 4 | — | 0110-giac-2.js |
| clipLook | 7527 | 8 | — | 0110-giac-2.js |
| clipPaste | 7535 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7548 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7617 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7626 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7655 | 27 | — | 0110-giac-2.js |
| parseBlock | 7683 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7697 | 21 | — | 0110-giac-2.js |
| formPaste | 7718 | 28 | — | 0110-giac-2.js |
| splitTop | 7748 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7759 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7802 | 9 | — | 0110-giac-2.js |
| hasX | 7817 | 1 | — | 0110-giac-2.js |
| r6 | 7818 | 1 | — | 0110-giac-2.js |
| eqVars | 7819 | 4 | — | 0110-giac-2.js |
| formGraphable | 7823 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7843 | 12 | — | 0110-giac-2.js |
| around | 7855 | 1 | — | 0110-giac-2.js |
| pairText | 7857 | 1 | — | 0110-giac-2.js |
| formGraph | 7858 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7942 | 11 | — | 0120-giac-3.js |
| plotSystem | 7954 | 15 | — | 0120-giac-3.js |
| matrixRows | 7980 | 15 | — | 0120-giac-3.js |
| graphRoute | 7995 | 39 | — | 0120-giac-3.js |
| graphOf | 8034 | 23 | — | 0120-giac-3.js |
| graphLabel | 8058 | 2 | — | 0120-giac-3.js |
| plottable | 8065 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8074 | 1 | — | 0120-giac-3.js |
| beforeClose | 8076 | 4 | — | 0120-giac-3.js |
| selectBox | 8082 | 17 | — | 0120-giac-3.js |
| firstPart | 8101 | 1 | — | 0120-giac-3.js |
| referenceParts | 8115 | 1 | — | 0120-giac-3.js |
| referenceText | 8116 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8117 | 1 | — | 0120-giac-3.js |
| lineRefs | 8119 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8120 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8147 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8169 | 1 | — | 0120-giac-3.js |
| asValue | 8172 | 1 | — | 0120-giac-3.js |
| refsPut | 8174 | 23 | — | 0120-giac-3.js |
| putAns | 8203 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8214 | 1 | — | 0120-giac-3.js |
| isOwnName | 8225 | 1 | — | 0120-giac-3.js |
| ansApart | 8226 | 1 | — | 0120-giac-3.js |
| ansFixed | 8227 | 12 | — | 0120-giac-3.js |
| ansNot | 8239 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8253 | 1 | — | 0120-giac-3.js |
| hasConstant | 8286 | 4 | — | 0120-giac-3.js |
| rowValue | 8291 | 9 | — | 0120-giac-3.js |
| insertText | 8304 | 1 | — | 0120-giac-3.js |
| wrapValue | 8305 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8308 | 7 | — | 0120-giac-3.js |
| roundHowText | 8316 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8322 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8328 | 1 | — | 0120-giac-3.js |
| sureZeros | 8333 | 5 | — | 0120-giac-3.js |
| farFrom | 8339 | 8 | — | 0120-giac-3.js |
| halfUlp | 8348 | 1 | — | 0120-giac-3.js |
| keptValue | 8356 | 11 | — | 0120-giac-3.js |
| applyUnc | 8369 | 1 | — | 0120-giac-3.js |
| settlePM | 8374 | 1 | — | 0120-giac-3.js |
| settleUnc | 8379 | 24 | — | 0120-giac-3.js |
| pmRight | 8420 | 1 | — | 0120-giac-3.js |
| lossKind | 8421 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8436 | 1 | — | 0120-giac-3.js |
| lossFound | 8440 | 18 | — | 0120-giac-3.js |
| settleLoss | 8460 | 35 | — | 0120-giac-3.js |
| lossPreview | 8497 | 6 | — | 0120-giac-3.js |
| decParts | 8505 | 1 | — | 0120-giac-3.js |
| sigDigits | 8507 | 1 | — | 0120-giac-3.js |
| roundSig | 8509 | 1 | — | 0120-giac-3.js |
| decAgree | 8511 | 1 | — | 0120-giac-3.js |
| curPrecision | 8513 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8517 | 1 | — | 0120-giac-3.js |
| ansBack | 8533 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8551 | 1 | — | 0120-giac-3.js |
| bigGet | 8557 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8560 | 1 | — | 0120-giac-3.js |
| bigTried | 8561 | 1 | — | 0120-giac-3.js |
| hpGet | 8562 | 1 | — | 0120-giac-3.js |
| selUnc | 8566 | 5 | — | 0120-giac-3.js |
| lineUsable | 8572 | 1 | — | 0120-giac-3.js |
| refApprox | 8574 | 7 | — | 0120-giac-3.js |
| refineRefs | 8585 | 36 | — | 0120-giac-3.js |
| askExact | 8631 | 8 | — | 0120-giac-3.js |
| askValue | 8639 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8655 | 23 | — | 0120-giac-3.js |
| knowSure | 8680 | 26 | — | 0120-giac-3.js |
| sureRefs | 8707 | 6 | — | 0120-giac-3.js |
| lineAgain | 8718 | 1 | — | 0120-giac-3.js |
| ungrouped | 8719 | 1 | — | 0120-giac-3.js |
| bigExact | 8720 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8761 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8773 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8779 | 4 | — | 0120-giac-3.js |
| insertResult | 8784 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8823 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8832 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8834 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8840 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8841 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8849 | 1 | — | 0120-giac-3.js |
| renderHistory | 8857 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8896 | 4 | — | 0120-giac-3.js |
| drawOlder | 8900 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8915 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8919 | 12 | — | 0120-giac-3.js |
| historyItem | 8932 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8995 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9021 | 16 | — | 0120-giac-3.js |
| oneItems | 9044 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9045 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9046 | 11 | — | 0120-giac-3.js |
| oneLines | 9057 | 14 | — | 0120-giac-3.js |
| edgeFade | 9073 | 6 | — | 0120-giac-3.js |
| fadeSel | 9083 | 1 | — | 0120-giac-3.js |
| fadesIn | 9084 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9097 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9109 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9140 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9192 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9193 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9201 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9236 | 1 | — | 0120-giac-3.js |
| historyMenu | 9237 | 93 | — | 0120-giac-3.js |
| functionOfX | 9333 | 8 | — | 0120-giac-3.js |
| outerParens | 9342 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9361 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9420 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9430 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9440 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9453 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9458 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9470 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9472 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9485 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9488 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9508 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9514 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9515 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9522 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9552 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9553 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9557 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9575 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9693 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9741 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9932 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9994 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10029 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10050 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11164 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11178 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11181 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11187 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11188 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11209 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11210 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11222 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11232 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11294 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11334 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11467 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11509 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11516 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11517 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11529 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11530 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11531 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11532 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11538 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11564 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11578 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11585 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11601 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11670 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11712 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11721 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11730 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11739 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11749 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11765 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11773 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11779 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11795 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11800 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11812 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11813 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11815 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11818 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11824 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11837 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11838 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11840 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11847 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11868 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11879 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11884 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11905 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11915 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11925 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11932 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11940 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11941 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11990 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11994 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12004 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12053 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12071 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12072 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12073 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12074 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12077 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12082 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12089 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12092 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12105 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12107 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12118 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12126 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12154 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12156 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12170 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12186 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12220 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12234 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12241 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12242 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12254 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12259 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12421 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12431 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12449 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12458 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12479 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12485 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12506 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12512 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12522 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12537 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12569 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12574 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12613 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12643 | 4 | — | 0150-a-line-of-the.js |
| layers | 12647 | 17 | — | 0150-a-line-of-the.js |
| panel | 12666 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12711 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12786 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12794 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12811 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12862 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12892 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12919 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12924 | 14 | — | 0160-examples.js |
| runStarter | 12938 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12948 | 1 | — | 0160-examples.js |
| useExample | 13090 | 4 | — | 0160-examples.js |
| openExamples | 13094 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13130 | 8 | — | 0170-catalogs.js |
| readCatalog | 13145 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13211 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13219 | 7 | — | 0170-catalogs.js |
| catName | 13267 | 1 | — | 0170-catalogs.js |
| openCatalog | 13437 | 68 | — | 0170-catalogs.js |
| localName | 13510 | 8 | — | 0170-catalogs.js |
| catalogRow | 13518 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13558 | 6 | — | 0170-catalogs.js |
| argSep | 13566 | 1 | — | 0170-catalogs.js |
| syntaxText | 13567 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13578 | 4 | — | 0170-catalogs.js |
| useItem | 13582 | 5 | — | 0170-catalogs.js |
| unitText | 13625 | 5 | — | 0170-catalogs.js |
| loadSugData | 13630 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13637 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13665 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13681 | 15 | — | 0170-catalogs.js |
| unitsIn | 13698 | 14 | — | 0170-catalogs.js |
| unitNote | 13712 | 1 | — | 0170-catalogs.js |
| conversionChips | 13750 | 13 | — | 0170-catalogs.js |
| nameChips | 13765 | 40 | — | 0170-catalogs.js |
| unitCategory | 13806 | 4 | — | 0170-catalogs.js |
| showSuggest | 13810 | 11 | — | 0170-catalogs.js |
| applySuggest | 13822 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13849 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13891 | 62 | — | 0170-catalogs.js |
| argContext | 13959 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13977 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14014 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14046 | 1 | — | 0180-plot.js |
| topParts | 14048 | 12 | — | 0180-plot.js |
| topEquals | 14061 | 9 | — | 0180-plot.js |
| polarText | 14071 | 1 | — | 0180-plot.js |
| lineItems | 14073 | 28 | — | 0180-plot.js |
| equal2dKey | 14105 | 1 | — | 0180-plot.js |
| equal2dFor | 14106 | 9 | — | 0180-plot.js |
| plotItems | 14115 | 7 | — | 0180-plot.js |
| itemDefines | 14125 | 1 | — | 0180-plot.js |
| boxKind | 14140 | 1 | — | 0180-plot.js |
| tRange | 14142 | 1 | — | 0180-plot.js |
| sampleCurve | 14144 | 28 | — | 0180-plot.js |
| marchCells | 14174 | 48 | — | 0180-plot.js |
| gridAxis | 14222 | 1 | — | 0180-plot.js |
| computeImplicit | 14224 | 50 | — | 0180-plot.js |
| implicitWindow | 14275 | 8 | — | 0180-plot.js |
| shownExpr | 14286 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14298 | 1 | — | 0190-sliders.js |
| fkLetters | 14301 | 4 | — | 0190-sliders.js |
| sliderLetters | 14305 | 10 | — | 0190-sliders.js |
| withSliders | 14316 | 4 | — | 0190-sliders.js |
| sliderOf | 14323 | 9 | — | 0190-sliders.js |
| sliderSet | 14332 | 5 | — | 0190-sliders.js |
| sliderValues | 14337 | 5 | — | 0190-sliders.js |
| sliderShown | 14342 | 1 | — | 0190-sliders.js |
| sliderBox | 14345 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14473 | 22 | — | 0190-sliders.js |
| sliderGif | 14497 | 39 | — | 0190-sliders.js |
| frameWithBand | 14537 | 12 | — | 0190-sliders.js |
| closedCurve | 14551 | 6 | — | 0190-sliders.js |
| selfCrossings | 14563 | 35 | — | 0190-sliders.js |
| crossesItself | 14598 | 40 | — | 0190-sliders.js |
| polarCover | 14647 | 42 | — | 0190-sliders.js |
| overlapShare | 14689 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14729 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14760 | 1 | — | 0190-sliders.js |
| curveValue | 14761 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14782 | 23 | — | 0190-sliders.js |
| computeCurves | 14805 | 12 | — | 0190-sliders.js |
| curvesBox | 14818 | 8 | — | 0190-sliders.js |
| drawCurves | 14826 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14846 | 10 | — | 0190-sliders.js |
| openPlot | 14856 | 213 | — | 0190-sliders.js |
| openPlotWith | 15077 | 30 | — | 0190-sliders.js |
| askEngine | 15112 | 4 | — | 0190-sliders.js |
| askNumber | 15121 | 4 | — | 0190-sliders.js |
| askText | 15127 | 1 | — | 0190-sliders.js |
| withoutC | 15131 | 8 | — | 0190-sliders.js |
| applyPending | 15140 | 45 | — | 0190-sliders.js |
| compute | 15185 | 98 | — | 0190-sliders.js |
| autoView | 15283 | 50 | — | 0190-sliders.js |
| ctlRoom | 15334 | 4 | — | 0190-sliders.js |
| withoutRoom | 15339 | 5 | — | 0190-sliders.js |
| gifRoom | 15345 | 5 | — | 0190-sliders.js |
| niceStep | 15350 | 6 | — | 0190-sliders.js |
| fmt | 15357 | 7 | — | 0190-sliders.js |
| gridValues | 15366 | 8 | — | 0190-sliders.js |
| viewOk | 15375 | 4 | — | 0190-sliders.js |
| draw | 15379 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15490 | 27 | — | 0190-sliders.js |
| shortValue | 15519 | 10 | — | 0190-sliders.js |
| zoom | 15529 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15560 | 134 | — | 0190-sliders.js |
| showPoint | 15694 | 22 | — | 0190-sliders.js |
| setItems | 15717 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15749 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15797 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15798 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15803 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15819 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15823 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15824 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15839 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15868 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15882 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15907 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15974 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15977 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15981 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15993 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16007 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16013 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16022 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16048 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16066 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16090 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16102 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16111 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16116 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16124 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16144 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16167 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16175 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16177 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16191 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16217 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16219 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16225 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16250 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16270 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16293 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16299 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16306 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16328 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16359 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16365 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16375 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16407 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16427 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16429 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16439 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16457 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16465 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16472 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16489 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16501 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16514 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16516 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16521 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16527 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16528 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16530 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16531 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16538 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16548 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16556 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16608 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16629 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16634 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16642 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16657 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16689 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16758 | 65 | — | 0230-area.js |
| syncAreaBox | 16824 | 8 | — | 0230-area.js |
| setAreaOpen | 16834 | 11 | — | 0230-area.js |
| revToggled | 16847 | 11 | — | 0230-area.js |
| revFailed | 16866 | 6 | — | 0230-area.js |
| revLit | 16872 | 1 | — | 0230-area.js |
| revTo3d | 16873 | 25 | — | 0230-area.js |
| revHint | 16900 | 13 | — | 0230-area.js |
| revReady | 16915 | 7 | — | 0230-area.js |
| buildShapes | 16926 | 27 | — | 0230-area.js |
| buildShapes2d | 16953 | 1 | — | 0230-area.js |
| drawShape2d | 16956 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16968 | 23 | — | 0230-area.js |
| areaG | 16991 | 1 | — | 0230-area.js |
| areaTyped | 16995 | 1 | — | 0230-area.js |
| areaPairChanged | 16996 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17068 | 16 | — | 0230-area.js |
| findCrossings | 17088 | 44 | — | 0230-area.js |
| crossingsOver | 17135 | 12 | — | 0230-area.js |
| short | 17148 | 1 | — | 0230-area.js |
| splitRoots | 17150 | 8 | — | 0230-area.js |
| computeArea | 17161 | 12 | — | 0230-area.js |
| areaNotDrawn | 17174 | 10 | — | 0230-area.js |
| areaKey | 17185 | 4 | — | 0230-area.js |
| showAreaMode | 17189 | 7 | — | 0230-area.js |
| setAreaMode | 17196 | 11 | — | 0230-area.js |
| revealArea | 17208 | 9 | — | 0230-area.js |
| computeAreaOnly | 17218 | 95 | — | 0230-area.js |
| seriesY | 17315 | 11 | — | 0230-area.js |
| drawArea | 17326 | 88 | — | 0230-area.js |
| fmtK | 17415 | 5 | — | 0230-area.js |
| revState | 17421 | 4 | — | 0230-area.js |
| revUndoable | 17425 | 12 | — | 0230-area.js |
| revRestore | 17437 | 7 | — | 0230-area.js |
| revOpen | 17445 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17464 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17465 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17467 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17472 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17487 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17500 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17515 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17564 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17571 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17578 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17589 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17612 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17633 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17647 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17657 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17661 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17716 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17718 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17864 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17891 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17982 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18128 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18160 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18173 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18189 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18190 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18192 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18204 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18217 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18224 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18228 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18239 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18445 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18462 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18628 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18646 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18649 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18673 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18693 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18700 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18725 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18738 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18804 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18917 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18952 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18965 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18995 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19017 | 1 | — | 0260-volume.js |
| shapeTo3d | 19019 | 7 | — | 0260-volume.js |
| buildVolume3d | 19026 | 146 | — | 0260-volume.js |
| volumeAuto | 19174 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19186 | 7 | — | 0260-volume.js |
| drawSphere | 19195 | 26 | — | 0260-volume.js |
| clearVolume | 19222 | 8 | — | 0260-volume.js |
| setVolumeShade | 19232 | 15 | — | 0260-volume.js |
| solidNow | 19255 | 7 | — | 0260-volume.js |
| showSolidValues | 19262 | 17 | — | 0260-volume.js |
| solidRefresh | 19280 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19285 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19292 | 30 | — | 0260-volume.js |
| volumeSetup | 19323 | 10 | — | 0260-volume.js |
| realRegion | 19343 | 10 | — | 0260-volume.js |
| findRealRegion | 19353 | 58 | — | 0260-volume.js |
| signChanges | 19412 | 9 | — | 0260-volume.js |
| polar | 19421 | 1 | — | 0260-volume.js |
| regionExpr | 19424 | 6 | — | 0260-volume.js |
| regionNumeric | 19432 | 10 | — | 0260-volume.js |
| regionDigits | 19443 | 1 | — | 0260-volume.js |
| regionExact | 19449 | 1 | — | 0260-volume.js |
| regionIntegral | 19452 | 8 | — | 0260-volume.js |
| aboutValue | 19461 | 1 | — | 0260-volume.js |
| computeVolume | 19464 | 32 | — | 0260-volume.js |
| encOffer | 19499 | 9 | — | 0260-volume.js |
| computeSurface | 19510 | 71 | — | 0260-volume.js |
| encD | 19604 | 1 | — | 0260-volume.js |
| encGrid | 19606 | 5 | — | 0260-volume.js |
| encParts | 19612 | 22 | — | 0260-volume.js |
| encEdge | 19636 | 14 | — | 0260-volume.js |
| nearSimples | 19651 | 12 | — | 0260-volume.js |
| nearSimple | 19663 | 1 | — | 0260-volume.js |
| shiftSq | 19665 | 1 | — | 0260-volume.js |
| encValues | 19667 | 1 | — | 0260-volume.js |
| encRound | 19669 | 39 | — | 0260-volume.js |
| encRect | 19710 | 33 | — | 0260-volume.js |
| encSum | 19745 | 28 | — | 0260-volume.js |
| encNumeric | 19775 | 6 | — | 0260-volume.js |
| encText | 19782 | 12 | — | 0260-volume.js |
| encExpr | 19796 | 13 | — | 0260-volume.js |
| encIntegral | 19811 | 20 | — | 0260-volume.js |
| encRegion | 19834 | 34 | — | 0260-volume.js |
| computeEnclosed | 19869 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19959 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19960 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19973 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19985 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20006 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20008 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20108 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20181 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20198 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20198 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20200 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20208 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20223 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20231 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20237 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20272 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20282 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20294 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20378 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20384 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20393 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20472 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20474 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20483 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20508 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20539 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20605 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20625 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20638 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20649 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20650 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20715 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20715 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20716 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20719 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20756 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20770 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20771 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20777 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20801 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20810 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20845 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20852 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20855 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20862 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20880 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20887 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20915 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20921 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20922 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21112 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21125 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21175 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21183 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21199 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21233 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21251 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21252 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21259 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21265 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21277 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21282 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21297 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21316 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21337 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21387 | 10 | — | 0290-3d-plot-1.js |
| labText | 21398 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21401 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21402 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21413 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21428 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21433 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21452 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21467 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21496 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21498 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21500 | 1 | — | 0290-3d-plot-1.js |
| digits | 21502 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21512 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21516 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21523 | 29 | — | 0290-3d-plot-1.js |
| digText | 21553 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21562 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21564 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21566 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21570 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21582 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21662 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21671 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21687 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21694 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21867 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21894 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21923 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21944 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21956 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21969 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21982 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22040 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22043 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22072 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22150 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22181 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22222 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22267 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22274 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22280 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22289 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22294 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22300 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22301 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22302 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22306 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22307 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22308 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22316 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22368 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22392 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22449 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22479 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22512 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22536 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22543 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22602 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22609 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22820 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22839 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22882 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22885 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22886 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22888 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22892 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22898 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23013 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23062 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23082 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23217 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23230 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23287 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23408 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23573 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23616 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23817 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23838 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23840 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23851 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23870 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23901 | 1 | — | 0310-3d-plot-3.js |
| pp | 23903 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23906 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23913 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23923 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23930 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23968 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24008 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24016 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24023 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24053 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24055 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24062 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24079 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24093 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24168 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24283 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24353 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24382 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24435 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24460 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24519 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24531 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24783 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24787 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25574 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25587 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25608 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25639 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25860 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25862 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25871 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25872 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25878 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25884 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25895 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25896 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25909 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25942 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25956 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25976 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25999 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26023 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26043 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26060 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26065 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26071 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26085 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26086 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26103 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26129 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26143 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26167 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26180 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26207 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26750 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26756 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26760 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26761 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26762 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26768 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26787 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26845 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26849 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26855 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26863 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26876 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27081 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27138 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27141 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27144 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27145 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27146 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27172 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27179 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27191 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27200 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27220 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27243 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27249 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27253 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27272 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27310 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27354 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27391 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27397 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27399 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27411 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27424 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27436 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27447 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27466 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27479 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27501 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27508 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27520 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27525 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27570 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27598 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27613 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27661 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27909 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27934 | 14 | — | 0380-user-definitions.js |
| noteNames | 27949 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27968 | 8 | — | 0380-user-definitions.js |
| noArgument | 27977 | 1 | — | 0380-user-definitions.js |
| savedForm | 27979 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27984 | 30 | — | 0380-user-definitions.js |
| renameDef | 28018 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28029 | 5 | — | 0380-user-definitions.js |
| defsNow | 28067 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28073 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28089 | 1 | — | 0380-user-definitions.js |
| openDefs | 28090 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28245 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28253 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28272 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28300 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28310 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28311 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28320 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28331 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28341 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28385 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28406 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28418 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28431 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28444 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28445 | 28 | — | 0400-history-search-selection.js |
| selKey | 28478 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28479 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28503 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28528 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28536 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28565 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28572 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28586 | 15 | — | 0400-history-search-selection.js |
| selMore | 28601 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28674 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28679 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28691 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28692 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28708 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28717 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28747 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28761 | 7 | — | 0410-memory-keys.js |
| showMemory | 28768 | 11 | — | 0410-memory-keys.js |
| memOp | 28785 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28804 | 1 | — | 0410-memory-keys.js |
| memRecall | 28813 | 3 | — | 0410-memory-keys.js |
| memAdd | 28818 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28888 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28902 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28919 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28924 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28941 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28951 | 5 | — | 0420-what-is-new.js |
| CARDS | 28958 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28966 | 5 | — | 0420-what-is-new.js |
| closeNews | 28973 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28974 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29018 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29041 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29042 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29045 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29056 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29058 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29086 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29092 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29100 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29105 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29114 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29164 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29166 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29182 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29192 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29202 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29210 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29212 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29233 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29255 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29273 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29282 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29299 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29302 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29308 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29317 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29327 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29338 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29363 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29367 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29374 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29395 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29396 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29410 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29416 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29422 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29437 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29541 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29548 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29576 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29582 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29591 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29598 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29605 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29611 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29616 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29621 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29622 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29623 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29632 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29637 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29648 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29655 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29679 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29682 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29699 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29730 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29740 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29745 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29748 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29751 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29755 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29766 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29785 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30007 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30024 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30026 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30034 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30038 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30045 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30054 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30061 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30068 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30091 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30092 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30096 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30108 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30122 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30184 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30217 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30304 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30317 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30354 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30356 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30358 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30361 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30368 | 1 | — | 0440-everyday-calculations.js |
| grown | 30371 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30373 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30452 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30454 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30493 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30500 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30502 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30503 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30524 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30542 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30546 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30605 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30615 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30625 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30723 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30797 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30846 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30923 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30967 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30977 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31037 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31044 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31046 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31068 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31073 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31074 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31120 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31135 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31139 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31145 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31151 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31198 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31214 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31216 | 5 | — | 0460-statistics-1.js |
| statNum | 31222 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31237 | 5 | — | 0460-statistics-1.js |
| statVal | 31246 | 4 | — | 0460-statistics-1.js |
| statPlain | 31258 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31269 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31281 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31293 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31306 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31313 | 4 | — | 0460-statistics-1.js |
| statMedian | 31323 | 1 | — | 0460-statistics-1.js |
| statSum | 31327 | 5 | — | 0460-statistics-1.js |
| statOne | 31333 | 17 | — | 0460-statistics-1.js |
| allSame | 31353 | 1 | — | 0460-statistics-1.js |
| statLine | 31356 | 17 | — | 0460-statistics-1.js |
| statR2 | 31375 | 10 | — | 0460-statistics-1.js |
| statModels | 31386 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31503 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31517 | 1 | — | 0460-statistics-1.js |
| notePut | 31518 | 1 | — | 0460-statistics-1.js |
| noteSum | 31519 | 1 | — | 0460-statistics-1.js |
| cellPut | 31522 | 1 | — | 0460-statistics-1.js |
| cellSum | 31523 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31524 | 21 | — | 0460-statistics-1.js |
| slipKey | 31573 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31575 | 155 | — | 0460-statistics-1.js |
| importDecode | 31747 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31765 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31786 | 7 | — | 0460-statistics-1.js |
| importParse | 31794 | 33 | — | 0460-statistics-1.js |
| importFailText | 31827 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31841 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31856 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31932 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31956 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31962 | 2 | — | 0460-statistics-1.js |
| noteWord | 31966 | 1 | — | 0460-statistics-1.js |
| noteUses | 31968 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31982 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32672 | 9 | — | 0470-statistics-2.js |
| DISTS | 32682 | 7 | — | 0470-statistics-2.js |
| distCheck | 32691 | 7 | — | 0470-statistics-2.js |
| distPdf | 32699 | 14 | — | 0470-statistics-2.js |
| distMoments | 32734 | 7 | — | 0470-statistics-2.js |
| distRange | 32741 | 8 | — | 0470-statistics-2.js |
| distExpr | 32755 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32770 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32790 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32833 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32861 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32877 | 8 | — | 0470-statistics-2.js |
| tickNum | 32885 | 1 | — | 0470-statistics-2.js |
| binStep | 32889 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32900 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32902 | 1 | — | 0470-statistics-2.js |
| statsNow | 32908 | 1 | — | 0470-statistics-2.js |
| statsWith | 32915 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32927 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32950 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32964 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33718 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33724 | 5 | — | 0470-statistics-2.js |
| unitKind | 33742 | 1 | — | 0470-statistics-2.js |
| convUnits | 33745 | 1 | — | 0470-statistics-2.js |
| unitShort | 33747 | 1 | — | 0470-statistics-2.js |
| unitName | 33749 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33751 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33752 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33754 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33756 | 4 | — | 0470-statistics-2.js |
| plainText | 33766 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33768 | 6 | — | 0470-statistics-2.js |
| currencySign | 33775 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33782 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33784 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33787 | 1 | — | 0470-statistics-2.js |
| unitParts | 33789 | 13 | — | 0470-statistics-2.js |
| unitWords | 33803 | 1 | — | 0470-statistics-2.js |
| unitFind | 33805 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33827 | 33 | — | 0470-statistics-2.js |
| openConverter | 33862 | 5 | — | 0470-statistics-2.js |
| convertPane | 33874 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33881 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34345 | 1 | — | 0480-tools-1.js |
| toolMatches | 34346 | 6 | — | 0480-tools-1.js |
| toolTexts | 34357 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34370 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34379 | 4 | — | 0480-tools-1.js |
| toolMoment | 34388 | 1 | — | 0480-tools-1.js |
| toolCopy | 34389 | 1 | — | 0480-tools-1.js |
| toolKeep | 34390 | 1 | — | 0480-tools-1.js |
| toolMemo | 34392 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34393 | 1 | — | 0480-tools-1.js |
| itApi | 34394 | 8 | — | 0480-tools-1.js |
| loadCAD | 34403 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34409 | 4 | — | 0480-tools-1.js |
| cadApi | 34413 | 12 | — | 0480-tools-1.js |
| openCAD | 34425 | 4 | — | 0480-tools-1.js |
| pickCad | 34431 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34456 | 8 | — | 0480-tools-1.js |
| cadArrived | 34464 | 26 | — | 0480-tools-1.js |
| loadAR | 34491 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34494 | 4 | — | 0480-tools-1.js |
| arApi | 34500 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34507 | 3 | — | 0480-tools-1.js |
| loadTech | 34513 | 4 | — | 0480-tools-1.js |
| jsonOf | 34517 | 1 | — | 0480-tools-1.js |
| techApi | 34518 | 23 | — | 0480-tools-1.js |
| openTech | 34541 | 3 | — | 0480-tools-1.js |
| openToolLine | 34545 | 1 | — | 0480-tools-1.js |
| itKindOf | 34550 | 17 | — | 0480-tools-1.js |
| itWork | 34567 | 4 | — | 0480-tools-1.js |
| itPreview | 34572 | 8 | — | 0480-tools-1.js |
| itCommit | 34581 | 13 | — | 0480-tools-1.js |
| updateItBand | 34597 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34613 | 3 | — | 0480-tools-1.js |
| useTool | 34616 | 11 | — | 0480-tools-1.js |
| toolRow | 34627 | 5 | — | 0480-tools-1.js |
| openTools | 34632 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34698 | 2 | — | 0480-tools-1.js |
| PV | 34701 | 23 | — | 0480-tools-1.js |
| PHYS | 34726 | 146 | — | 0480-tools-1.js |
| typedSig | 34874 | 8 | — | 0480-tools-1.js |
| sigRound | 34886 | 17 | — | 0480-tools-1.js |
| unitShow | 34904 | 1 | — | 0480-tools-1.js |
| supNum | 34905 | 1 | — | 0480-tools-1.js |
| unitDim | 34908 | 8 | — | 0480-tools-1.js |
| closedExpr | 34919 | 1 | — | 0480-tools-1.js |
| physValue | 34920 | 16 | — | 0480-tools-1.js |
| physParse | 34937 | 6 | — | 0480-tools-1.js |
| physAsk | 34956 | 1 | — | 0480-tools-1.js |
| physGate | 34958 | 21 | — | 0480-tools-1.js |
| physSolve | 34979 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35031 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35228 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35229 | 1 | — | 0480-tools-1.js |
| prRng | 35232 | 5 | — | 0480-tools-1.js |
| prGcd | 35237 | 1 | — | 0480-tools-1.js |
| prQ | 35238 | 1 | — | 0480-tools-1.js |
| prQtext | 35239 | 1 | — | 0480-tools-1.js |
| prPoly | 35242 | 9 | — | 0480-tools-1.js |
| prMake | 35252 | 75 | — | 0480-tools-1.js |
| prSteps | 35328 | 1 | — | 0480-tools-1.js |
| prAsk | 35329 | 6 | — | 0480-tools-1.js |
| prAnswer | 35336 | 8 | — | 0480-tools-1.js |
| prParts | 35345 | 7 | — | 0480-tools-1.js |
| prJudge | 35353 | 23 | — | 0480-tools-1.js |
| prHint | 35377 | 11 | — | 0480-tools-1.js |
| prRedo | 35388 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35389 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35390 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35394 | 2 | — | 0480-tools-1.js |
| prIsIT | 35396 | 1 | — | 0480-tools-1.js |
| prSub | 35397 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35398 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35399 | 76 | — | 0480-tools-1.js |
| prAskIT | 35475 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35501 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35513 | 18 | — | 0480-tools-1.js |
| prHintIT | 35532 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35560 | 32 | — | 0480-tools-1.js |
| itGoName | 35708 | 6 | — | 0490-tools-2.js |
| itGo | 35714 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35719 | 23 | — | 0490-tools-2.js |
| openITIndex | 35742 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35756 | 13 | — | 0490-tools-2.js |
| prPrint | 35769 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35779 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35889 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35973 | 1 | — | 0490-tools-2.js |
| cardOf | 35982 | 1 | — | 0490-tools-2.js |
| levelName | 35983 | 1 | — | 0490-tools-2.js |
| openLearn | 35984 | 30 | — | 0490-tools-2.js |
| cardGraph | 36015 | 37 | — | 0490-tools-2.js |
| cardExample | 36056 | 18 | — | 0490-tools-2.js |
| cardSection | 36074 | 1 | — | 0490-tools-2.js |
| symLearned | 36091 | 1 | — | 0490-tools-2.js |
| symDictInto | 36092 | 25 | — | 0490-tools-2.js |
| symExample | 36121 | 7 | — | 0490-tools-2.js |
| symSlider | 36129 | 28 | — | 0490-tools-2.js |
| openSymCard | 36158 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36185 | 33 | — | 0490-tools-2.js |
| openCard | 36219 | 34 | — | 0490-tools-2.js |
| autoArgs | 36254 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36255 | 27 | — | 0490-tools-2.js |
| keyWhere | 36286 | 8 | — | 0490-tools-2.js |
| howShown | 36294 | 1 | — | 0490-tools-2.js |
| howGo | 36295 | 1 | — | 0490-tools-2.js |
| howRow | 36296 | 9 | — | 0490-tools-2.js |
| cardForLine | 36306 | 24 | — | 0490-tools-2.js |
| cardKeys | 36331 | 1 | — | 0490-tools-2.js |
| cardHow | 36336 | 7 | — | 0490-tools-2.js |
| lsE | 36344 | 1 | — | 0490-tools-2.js |
| lsS | 36345 | 1 | — | 0490-tools-2.js |
| ownText | 36347 | 1 | — | 0490-tools-2.js |
| lessonFill | 36358 | 10 | — | 0490-tools-2.js |
| prHow | 36370 | 1 | — | 0490-tools-2.js |
| unitSheet | 36373 | 10 | — | 0490-tools-2.js |
| newestLine | 36386 | 1 | — | 0490-tools-2.js |
| openToolId | 36387 | 1 | — | 0490-tools-2.js |
| open3dTry | 36388 | 7 | — | 0490-tools-2.js |
| needLine | 36395 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36396 | 36 | — | 0490-tools-2.js |
| openAppCard | 36432 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36451 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36456 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36464 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36476 | 8 | — | 0500-lists.js |
| openLists | 36484 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36508 | 2 | — | 0510-result-actions.js |
| copyActs | 36510 | 1 | — | 0510-result-actions.js |
| valueSheet | 36511 | 6 | — | 0510-result-actions.js |
| resultSheet | 36525 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36538 | 7 | — | 0510-result-actions.js |
| keepResult | 36553 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36563 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36739 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36947 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36989 | 1 | — | 0520-settings.js |
| updateChips | 36990 | 12 | — | 0520-settings.js |
| fitBar | 37010 | 6 | — | 0520-settings.js |
| fitEntry | 37035 | 27 | — | 0520-settings.js |
| fieldInSight | 37064 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37074 | 10 | — | 0520-settings.js |
| precisionOther | 37085 | 6 | — | 0520-settings.js |
| cycle | 37091 | 7 | — | 0520-settings.js |
| quickNow | 37102 | 1 | — | 0520-settings.js |
| quickSheet | 37103 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37125 | 6 | — | 0520-settings.js |
| saveSettings | 37136 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37154 | 5 | — | 0530-about.js |
| shareApp | 37160 | 6 | — | 0530-about.js |
| sendFeedback | 37168 | 9 | — | 0530-about.js |
| openAbout | 37177 | 53 | — | 0530-about.js |
| loadLicenses | 37231 | 10 | — | 0530-about.js |
| openLicenses | 37241 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37270 | 1 | — | 0540-pro.js |
| proPrompt | 37276 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37313 | 5 | — | 0540-pro.js |
| openTerms | 37321 | 1 | — | 0540-pro.js |
| cautionLine | 37327 | 4 | — | 0540-pro.js |
| joinSentences | 37332 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37337 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37349 | 1 | — | 0540-pro.js |
| PRO_LINE | 37351 | 24 | — | 0540-pro.js |
| PRO_INFO | 37376 | 32 | — | 0540-pro.js |
| proFeatures | 37412 | 7 | — | 0540-pro.js |
| proIco | 37442 | 6 | — | 0540-pro.js |
| freeFeatures | 37449 | 6 | — | 0540-pro.js |
| openPro | 37455 | 7 | — | 0540-pro.js |
| proStrip | 37466 | 18 | — | 0540-pro.js |
| fillPro | 37484 | 78 | — | 0540-pro.js |
| buyPro | 37562 | 4 | — | 0540-pro.js |
| restorePro | 37566 | 5 | — | 0540-pro.js |
| proChanged | 37572 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37588 | 30 | — | 0550-export.js |
| plainNumber | 37623 | 4 | — | 0550-export.js |
| clearHistImport | 37635 | 4 | histImport | 0550-export.js |
| importHistory | 37639 | 6 | histImport | 0550-export.js |
| csvContext | 37660 | 6 | — | 0550-export.js |
| readContext | 37666 | 13 | — | 0550-export.js |
| mapSnapshot | 37679 | 1 | — | 0550-export.js |
| fitFormOk | 37684 | 1 | — | 0550-export.js |
| histArith | 37685 | 1 | — | 0550-export.js |
| histValueOk | 37686 | 1 | — | 0550-export.js |
| saysExact | 37689 | 1 | — | 0550-export.js |
| keptValueOk | 37690 | 1 | — | 0550-export.js |
| histDec | 37698 | 1 | — | 0550-export.js |
| histKindCell | 37706 | 1 | — | 0550-export.js |
| histValueCell | 37714 | 1 | — | 0550-export.js |
| histSolFits | 37717 | 9 | — | 0550-export.js |
| histValueFits | 37729 | 21 | — | 0550-export.js |
| histToolFromFile | 37754 | 15 | — | 0550-export.js |
| exprForm | 37773 | 1 | — | 0550-export.js |
| histKeyExpr | 37774 | 1 | — | 0550-export.js |
| histFromComma | 37776 | 7 | — | 0550-export.js |
| histFromFile | 37787 | 6 | — | 0550-export.js |
| histExprFromFile | 37796 | 4 | — | 0550-export.js |
| histMinute | 37802 | 1 | — | 0550-export.js |
| histFileSame | 37815 | 23 | — | 0550-export.js |
| histAnswerKey | 37841 | 6 | — | 0550-export.js |
| histSameLine | 37850 | 2 | — | 0550-export.js |
| renumberRead | 37856 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37871 | 6 | — | 0550-export.js |
| parseHistoryFile | 37878 | 98 | — | 0550-export.js |
| histCsvKey | 38001 | 1 | — | 0550-export.js |
| readHistoryFile | 38010 | 85 | histPinned | 0550-export.js |
| historyFileText | 38099 | 1 | — | 0550-export.js |
| exportHistory | 38102 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38126 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38131 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38139 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38149 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38155 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38164 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38182 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38212 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38235 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38247 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38258 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38296 | 7 | — | 0570-back-pause.js |
| resetKeys | 38307 | 5 | — | 0570-back-pause.js |
| resetSheet | 38312 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38337 | 12 | — | 0570-back-pause.js |
| undoReady | 38351 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38355 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38357 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38360 | 7 | — | 0570-back-pause.js |
| resetAll | 38367 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38397 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38406 | 23 | — | 0570-back-pause.js |
| defsOf | 38429 | 1 | — | 0570-back-pause.js |
| namesGone | 38431 | 10 | — | 0570-back-pause.js |
| putBackLater | 38444 | 7 | — | 0570-back-pause.js |
| lostSheet | 38453 | 10 | — | 0570-back-pause.js |
| resetUndo | 38463 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38524 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38533 | 4 | — | 0570-back-pause.js |
| plainObj | 38537 | 1 | — | 0570-back-pause.js |
| keptInner | 38539 | 1 | — | 0570-back-pause.js |
| nameOk | 38541 | 1 | — | 0570-back-pause.js |
| textOk | 38542 | 1 | — | 0570-back-pause.js |
| defVarOk | 38543 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38544 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38547 | 2 | — | 0570-back-pause.js |
| backupValue | 38550 | 57 | — | 0570-back-pause.js |
| backupCheck | 38610 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38659 | 4 | — | 0570-back-pause.js |
| utf8Size | 38684 | 10 | — | 0570-back-pause.js |
| megabytes | 38694 | 1 | — | 0570-back-pause.js |
| groupedInt | 38695 | 1 | — | 0570-back-pause.js |
| backupOver | 38697 | 35 | — | 0570-back-pause.js |
| backupData | 38733 | 24 | — | 0570-back-pause.js |
| backupExport | 38757 | 31 | — | 0570-back-pause.js |
| backupSaved | 38789 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38803 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38821 | 13 | — | 0570-back-pause.js |
| backupArrived | 38835 | 7 | — | 0570-back-pause.js |
| backupSheet | 38843 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38873 | 1 | — | 0570-back-pause.js |
| defineEach | 38875 | 13 | — | 0570-back-pause.js |
| backupApply | 38888 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38939 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38940 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38973 | 3 | — | 0580-boot.js |
| activeSkin | 38976 | 1 | — | 0580-boot.js |
| skinFace | 38978 | 6 | — | 0580-boot.js |
| openSettingAt | 38985 | 8 | — | 0580-boot.js |
| openThemes | 38994 | 5 | — | 0580-boot.js |
| closeSkinTip | 39004 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39005 | 21 | skinTip | 0580-boot.js |
| tellBars | 39029 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39039 | 7 | — | 0580-boot.js |
| addKeyHint | 39047 | 4 | — | 0580-boot.js |
| syncKeyHints | 39051 | 6 | — | 0580-boot.js |
| fitKeyHints | 39059 | 13 | — | 0580-boot.js |
| applyTheme | 39073 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39104 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39129 | 19 | — | 0580-boot.js |
| chooseLanguage | 39151 | 5 | — | 0580-boot.js |
| langAutoLabel | 39157 | 5 | — | 0580-boot.js |
| langAutoNote | 39162 | 1 | — | 0580-boot.js |
| setLanguage | 39163 | 25 | — | 0580-boot.js |
| laterScript | 39216 | 19 | — | 0580-boot.js |
| holdTaps | 39236 | 14 | — | 0580-boot.js |
| readKatex | 39251 | 13 | — | 0580-boot.js |
| afterStart | 39265 | 1 | — | 0580-boot.js |
| boot | 39266 | 33 | — | 0580-boot.js |
| startEngine | 39299 | 45 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39344 | 8 | — | 0580-boot.js |
